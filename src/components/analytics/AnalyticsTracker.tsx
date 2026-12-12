'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import {
  trackVisitor,
  trackSession,
  trackPageView,
  trackEvent,
  trackCTA,
} from '@/features/analytics/actions/analytics';
import { generateFingerprint } from '@/lib/fingerprint';

export function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const scrollDepthRef = useRef(0);
  const startTimeRef = useRef(Date.now());
  const rageClickRef = useRef({ count: 0, lastTarget: null as HTMLElement | null, lastTime: 0 });
  const initializationRef = useRef(false);
  const [isSessionReady, setIsSessionReady] = useState(false);

  const getOrSetId = useCallback((key: string) => {
    if (typeof window === 'undefined') return '';
    let id = localStorage.getItem(key);
    if (!id) {
      id = uuidv4();
      localStorage.setItem(key, id);
    }
    return id;
  }, []);

  const getDetailedInfo = useCallback(async (externalSignal?: AbortSignal) => {
    if (typeof window === 'undefined') return {};
    const ua = navigator.userAgent;
    let geo = { city: 'unknown', country: 'unknown' };
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const onExternalAbort = () => controller.abort();

    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', onExternalAbort, { once: true });
      }
    }

    try {
      const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
      if (res.ok) {
        const data = await res.json();
        geo = { city: data.city || 'unknown', country: data.country_name || 'unknown' };
      }
    } catch {
      // Silently ignore geo lookup errors or aborts
    } finally {
      clearTimeout(timeoutId);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    }

    return {
      device: {
        type: /mobile/i.test(ua) ? 'mobile' : 'desktop',
        platform: navigator.platform,
      },
      browser: { ua, language: navigator.language },
      geo,
    };
  }, []);

  useEffect(() => {
    // 🛑 EXCLUSION CHECK
    if (typeof window !== 'undefined' && document.cookie.includes('prism_exclude_tracking=true')) {
      return;
    }

    let isMounted = true;
    const controller = new AbortController();

    const handleScroll = () => {
      if (document.cookie.includes('prism_exclude_tracking=true')) return;
      const scrollHeight = document.documentElement.scrollHeight;
      if (scrollHeight <= 0) return;

      const scrollPercent = Math.min(
        100,
        Math.round(((window.scrollY + window.innerHeight) / scrollHeight) * 100)
      );
      if (Number.isFinite(scrollPercent) && scrollPercent > scrollDepthRef.current) {
        scrollDepthRef.current = scrollPercent;
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (document.cookie.includes('prism_exclude_tracking=true')) return;
      const activeSessionId = sessionStorage.getItem('prism_session_id');
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest('button, a');

      const now = Date.now();
      if (rageClickRef.current.lastTarget === target && now - rageClickRef.current.lastTime < 500) {
        rageClickRef.current.count++;
        if (rageClickRef.current.count >= 3 && activeSessionId) {
          Promise.resolve(
            trackEvent({
              sessionId: activeSessionId,
              type: 'rage_click',
              label: target.tagName,
              path: window.location.pathname,
            })
          ).catch(() => {});
          rageClickRef.current.count = 0;
        }
      } else {
        rageClickRef.current.count = 1;
        rageClickRef.current.lastTarget = target;
      }
      rageClickRef.current.lastTime = now;

      if (clickable && activeSessionId) {
        const label = clickable.textContent?.trim().substring(0, 50) || 'unlabeled';
        const targetUrl = (clickable as HTMLAnchorElement).href || '';
        const elementId = clickable.id || '';

        sessionStorage.setItem('prism_last_cta', label);

        Promise.resolve(
          trackCTA({
            sessionId: activeSessionId,
            ctaName: label,
            page: window.location.pathname,
            targetUrl,
            elementId,
          })
        ).catch(() => {});
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClick);

    async function initTracking() {
      try {
        if (initializationRef.current) {
          if (sessionStorage.getItem('prism_session_id') && isMounted) {
            setIsSessionReady(true);
          }
          return;
        }
        initializationRef.current = true;

        const existingSessionId = sessionStorage.getItem('prism_session_id');
        if (existingSessionId) {
          if (isMounted) setIsSessionReady(true);
          return;
        }

        const fingerprint = await generateFingerprint();
        if (!isMounted || controller.signal.aborted) {
          initializationRef.current = false;
          return;
        }

        const details = await getDetailedInfo(controller.signal);
        if (!isMounted || controller.signal.aborted) {
          initializationRef.current = false;
          return;
        }

        const visitorId = getOrSetId('prism_visitor_id');
        const sessionId = uuidv4();
        sessionStorage.setItem('prism_session_id', sessionId);
        sessionStorage.setItem('prism_session_start', Date.now().toString());
        localStorage.setItem('prism_fingerprint', fingerprint);

        const urlRef = searchParams.get('ref');
        if (urlRef) localStorage.setItem('prism_referrer_id', urlRef);

        await trackVisitor({
          visitorId,
          fingerprint,
          details,
          referrerId: localStorage.getItem('prism_referrer_id'),
        });

        if (!isMounted || controller.signal.aborted) return;

        await trackSession({
          sessionId,
          visitorId,
          info: {
            landingPage: window.location.pathname,
            referrer: document.referrer || 'direct',
            utm: {
              source: searchParams.get('utm_source'),
              medium: searchParams.get('utm_medium'),
              campaign: searchParams.get('utm_campaign'),
            },
            clickIds: {
              gclid: searchParams.get('gclid'),
              fbclid: searchParams.get('fbclid'),
            },
          },
        });

        if (isMounted) {
          setIsSessionReady(true);
        }
      } catch {
        // Silently ignore analytics initialization/network errors
      }
    }

    initTracking();

    return () => {
      isMounted = false;
      controller.abort();
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClick);
    };
  }, [getDetailedInfo, getOrSetId, searchParams]);

  useEffect(() => {
    if (!isSessionReady) return;

    // 🛑 EXCLUSION CHECK
    if (typeof window !== 'undefined' && document.cookie.includes('prism_exclude_tracking=true')) return;

    let isMounted = true;
    const sessionId = sessionStorage.getItem('prism_session_id');
    if (!sessionId) return;

    const trackCurrentPage = async () => {
      try {
        const timeSpent = Math.round((Date.now() - startTimeRef.current) / 1000);
        const loadTime =
          typeof window !== 'undefined' && window.performance
            ? Math.round(window.performance.now())
            : 0;

        await trackPageView({
          sessionId,
          path: pathname,
          title: document.title,
          metrics: {
            timeSpent,
            scrollDepth: scrollDepthRef.current,
            loadTime,
          },
          metadata: {
            referrer: document.referrer,
          },
        });

        if (isMounted) {
          startTimeRef.current = Date.now();
          scrollDepthRef.current = 0;
        }
      } catch {
        // Silently ignore analytics page-view errors
      }
    };

    trackCurrentPage();

    return () => {
      isMounted = false;
    };
  }, [pathname, isSessionReady]);

  return null;
}
