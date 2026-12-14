'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GOOGLE_ADS_CONVERSION_SEND_TO = 'AW-18631070785/0IFpCJTJ7codEMGo_rNF';

/**
 * Fires the Google Ads "Website Lead Form" conversion event once on mount,
 * supporting both direct loads and Next.js App Router client transitions.
 */
export function GoogleAdsConversion() {
  const hasFiredRef = useRef(false);

  useEffect(() => {
    if (hasFiredRef.current || typeof window === 'undefined') return;
    hasFiredRef.current = true;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag() {
        // Google's gtag.js queue processor expects IArguments entries pushed to dataLayer.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };
    }

    window.gtag('event', 'conversion', {
      send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
    });
  }, []);

  return null;
}
