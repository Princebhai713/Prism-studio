'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  CheckCircle2,
  Circle,
  Printer,
  Mail,
  Phone,
  Copy,
  Check,
  Sparkles,
  FileText,
  Clock,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';

const SLUG = 'viva-interior';
const CONTACT_PHONE = '8601825502';
const CONTACT_PHONE_E164 = '+918601825502';
const CONTACT_EMAIL = 'prismwebstudio22@gmail.com';

interface ChecklistSection {
  id: string;
  number: string;
  title: string;
  items: { id: string; text: string }[];
}

const REQUIREMENT_SECTIONS: ChecklistSection[] = [
  {
    id: 'branding',
    number: '1',
    title: 'ब्रांडिंग और बेसिक डिटेल्स',
    items: [
      { id: 'logo', text: 'आपका Logo (हाई क्वालिटी में)' },
      {
        id: 'about',
        text: 'ओनर का नाम और कंपनी के बारे में (About Us) 4-5 लाइन की बेसिक जानकारी',
      },
    ],
  },
  {
    id: 'contact',
    number: '2',
    title: 'कॉन्टैक्ट और सोशल मीडिया',
    items: [
      {
        id: 'contact-details',
        text: 'कॉल/WhatsApp नंबर, ईमेल आईडी, ऑफिस का पूरा पता और Google Map लोकेशन',
      },
      {
        id: 'social-links',
        text: 'Instagram / Facebook / YouTube लिंक्स (अगर हैं तो)',
      },
    ],
  },
  {
    id: 'services',
    number: '3',
    title: 'सर्विसेज़ और लोकेशन',
    items: [
      {
        id: 'services-list',
        text: 'आपकी मुख्य सर्विसेज़ की लिस्ट (जैसे Modular Kitchen, Full Home Interior, आदि)',
      },
      {
        id: 'service-areas',
        text: 'किन-किन शहरों या एरिया में आप काम करते हैं',
      },
    ],
  },
  {
    id: 'projects',
    number: '4',
    title: 'प्रोजेक्ट्स की फोटो और वीडियो',
    items: [
      {
        id: 'media-files',
        text: 'आपके किए गए काम की ओरिजिनल फोटो और वीडियो',
      },
      {
        id: 'project-details',
        text: '5-10 प्रोजेक्ट्स की थोड़ी डिटेल (जैसे प्रोजेक्ट का नाम और शहर)',
      },
    ],
  },
  {
    id: 'reviews',
    number: '5',
    title: 'क्लाइंट रिव्यू',
    items: [
      {
        id: 'client-reviews',
        text: '3-5 कस्टमर फीडबैक (या Google Review लिंक)',
      },
    ],
  },
];

const PAYMENT_PHASES = [
  {
    id: 'phase-1',
    phase: 'पहला चरण (एडवांस)',
    percent: '30%',
    amount: '₹6,600',
    description: 'कंटेंट लिखने और वेबसाइट का काम शुरू करने से पहले।',
  },
  {
    id: 'phase-2',
    phase: 'दूसरा चरण',
    percent: '30%',
    amount: '₹6,600',
    description:
      'जब सारा कंटेंट और वेबसाइट का डेमो प्रीव्यू आपको दिखा दिया जाएगा (कि बनने के बाद वेबसाइट कैसी दिखेगी)।',
  },
  {
    id: 'phase-3',
    phase: 'अंतिम चरण',
    percent: '40%',
    amount: '₹8,800',
    description: 'वेबसाइट फाइनल होकर लाइव होते समय।',
  },
];

const ALL_ITEM_IDS = REQUIREMENT_SECTIONS.flatMap((s) => s.items.map((i) => i.id));

function getVisitorId(): string {
  if (typeof window === 'undefined') return 'server';
  const key = 'prism_proposal_visitor_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = `vis_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, id);
  }
  return id;
}

function getSessionId(): string {
  if (typeof window === 'undefined') return 'server';
  const key = 'prism_proposal_session_id_viva';
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `ses_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

function parseDeviceInfo() {
  const ua = navigator.userAgent || '';
  const isTablet = /ipad|tablet|(android(?!.*mobile))/i.test(ua);
  const isMobile = !isTablet && /mobile|iphone|ipod|android|blackberry|iemobile/i.test(ua);
  const deviceType = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

  let os = 'Unknown';
  if (/windows/i.test(ua)) os = 'Windows';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/mac os/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Unknown';
  if (/edg/i.test(ua)) browser = 'Edge';
  else if (/opr|opera/i.test(ua)) browser = 'Opera';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/safari/i.test(ua)) browser = 'Safari';
  else if (/firefox/i.test(ua)) browser = 'Firefox';

  return {
    deviceType,
    os,
    browser,
    screenSize: `${window.screen.width}x${window.screen.height}`,
    viewportSize: `${window.innerWidth}x${window.innerHeight}`,
    language: navigator.language || '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    referrer: document.referrer || '',
  };
}

export default function VivaInteriorProposal() {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [acceptedName, setAcceptedName] = useState('');
  const [acceptedNote, setAcceptedNote] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [submittingAccept, setSubmittingAccept] = useState(false);

  // Telemetry refs (no re-renders while tracking!)
  const visitorIdRef = useRef<string>('');
  const sessionIdRef = useRef<string>('');
  const deviceRef = useRef<ReturnType<typeof parseDeviceInfo> | null>(null);
  const activeSecondsRef = useRef(0);
  const maxScrollDepthRef = useRef(0);
  const tabSwitchesRef = useRef(0);
  const sectionTimesRef = useRef<Record<string, number>>({});
  const visibleSectionsRef = useRef<Set<string>>(new Set());
  const ctaClicksRef = useRef(0);
  const copyCountRef = useRef(0);
  const printCountRef = useRef(0);
  const checkedRef = useRef<string[]>([]);
  const acceptedRef = useRef(false);
  const acceptedNameRef = useRef('');
  const acceptedNoteRef = useRef('');
  const scrollMilestonesRef = useRef<Set<number>>(new Set());

  const sendTrack = useCallback(
    (
      eventType: string,
      extra?: {
        eventLabel?: string;
        sectionId?: string;
        metadata?: Record<string, any>;
        useBeacon?: boolean;
      }
    ) => {
      if (!sessionIdRef.current || !visitorIdRef.current) return;
      const payload = {
        slug: SLUG,
        sessionId: sessionIdRef.current,
        visitorId: visitorIdRef.current,
        eventType,
        eventLabel: extra?.eventLabel,
        sectionId: extra?.sectionId,
        metadata: extra?.metadata,
        ...(deviceRef.current || {}),
        activeSeconds: activeSecondsRef.current,
        maxScrollDepth: maxScrollDepthRef.current,
        tabSwitches: tabSwitchesRef.current,
        sectionTimes: { ...sectionTimesRef.current },
        checkedItems: [...checkedRef.current],
        ctaClicks: ctaClicksRef.current,
        copyCount: copyCountRef.current,
        printCount: printCountRef.current,
        accepted: acceptedRef.current,
        acceptedName: acceptedNameRef.current || undefined,
        acceptedNote: acceptedNoteRef.current || undefined,
      };

      const body = JSON.stringify(payload);
      if (extra?.useBeacon && typeof navigator.sendBeacon === 'function') {
        try {
          const blob = new Blob([body], { type: 'application/json' });
          navigator.sendBeacon('/api/proposal-track', blob);
          return;
        } catch {
          // fallback to fetch below
        }
      }

      fetch('/api/proposal-track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {
        // silent fail so client experience is never disturbed
      });
    },
    []
  );

  // Restore saved checklist & acceptance state locally
  useEffect(() => {
    try {
      const saved = localStorage.getItem('viva_interior_checked');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckedItems(parsed);
          checkedRef.current = parsed;
        }
      }
      const savedAcc = localStorage.getItem('viva_interior_accepted');
      if (savedAcc === 'true') {
        setAccepted(true);
        acceptedRef.current = true;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Main Advance-Level Tracking Engine
  useEffect(() => {
    visitorIdRef.current = getVisitorId();
    sessionIdRef.current = getSessionId();
    deviceRef.current = parseDeviceInfo();

    // 1. Initial Open Event
    sendTrack('open', { eventLabel: 'Viva Interior Proposal Opened' });

    // 2. Active Time + Per-Section Dwell Timer (pauses when tab hidden)
    const tick = setInterval(() => {
      if (document.visibilityState === 'visible') {
        activeSecondsRef.current += 1;
        visibleSectionsRef.current.forEach((secId) => {
          sectionTimesRef.current[secId] = (sectionTimesRef.current[secId] || 0) + 1;
        });
      }
    }, 1000);

    // 3. Heartbeat flush every 12 seconds
    const heartbeat = setInterval(() => {
      if (document.visibilityState === 'visible') {
        sendTrack('heartbeat');
      }
    }, 12000);

    // 4. IntersectionObserver for per-section reading time
    const sectionEls = document.querySelectorAll('[data-track-section]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const secId = entry.target.getAttribute('data-track-section');
          if (!secId) return;
          if (entry.isIntersecting) {
            visibleSectionsRef.current.add(secId);
          } else {
            visibleSectionsRef.current.delete(secId);
          }
        });
      },
      { threshold: 0.35 }
    );
    sectionEls.forEach((el) => observer.observe(el));

    // 5. Scroll Depth Milestones (25 / 50 / 75 / 100)
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        maxScrollDepthRef.current = 100;
        return;
      }
      const pct = Math.min(100, Math.round((window.scrollY / docHeight) * 100));
      if (pct > maxScrollDepthRef.current) {
        maxScrollDepthRef.current = pct;
      }
      for (const milestone of [25, 50, 75, 100]) {
        if (pct >= milestone && !scrollMilestonesRef.current.has(milestone)) {
          scrollMilestonesRef.current.add(milestone);
          sendTrack('scroll_milestone', {
            eventLabel: `Scrolled ${milestone}%`,
            metadata: { depth: milestone },
          });
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 6. Tab Visibility / Exit Beacon
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        tabSwitchesRef.current += 1;
        sendTrack('tab_hidden', { eventLabel: 'Switched tab / minimized', useBeacon: true });
      } else {
        sendTrack('tab_returned', { eventLabel: 'Returned to proposal' });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // 7. Text Copy Detection (e.g. client copies ₹22,000 or email/phone)
    const handleCopy = () => {
      const selected = window.getSelection()?.toString().trim() || '';
      if (!selected) return;
      copyCountRef.current += 1;
      sendTrack('text_copy', {
        eventLabel: `Copied: ${selected.slice(0, 80)}`,
        metadata: { snippet: selected.slice(0, 120) },
      });
    };
    document.addEventListener('copy', handleCopy);

    // 8. Final Exit Beacon
    const handlePageHide = () => {
      sendTrack('page_exit', { eventLabel: 'Closed or navigated away', useBeacon: true });
    };
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      clearInterval(tick);
      clearInterval(heartbeat);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('copy', handleCopy);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [sendTrack]);

  const toggleItem = (itemId: string, sectionId: string, label: string) => {
    setCheckedItems((prev) => {
      const exists = prev.includes(itemId);
      const next = exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      checkedRef.current = next;
      try {
        localStorage.setItem('viva_interior_checked', JSON.stringify(next));
      } catch {
        // ignore
      }
      sendTrack('checklist_toggle', {
        eventLabel: `${exists ? 'Unchecked' : 'Checked'}: ${label.slice(0, 60)}`,
        sectionId,
        metadata: { itemId, checked: !exists, totalChecked: next.length },
      });
      return next;
    });
  };

  const handleCopyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      copyCountRef.current += 1;
      sendTrack('copy_button', { eventLabel: `Copied ${label}` });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handlePrint = () => {
    printCountRef.current += 1;
    sendTrack('print_pdf', { eventLabel: 'Clicked Print / Save PDF' });
    window.print();
  };

  const handleCtaClick = (type: string, label: string) => {
    ctaClicksRef.current += 1;
    sendTrack(type, { eventLabel: label });
  };

  const handleAcceptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingAccept(true);
    acceptedRef.current = true;
    acceptedNameRef.current = acceptedName.trim() || 'Viva Interior Team';
    acceptedNoteRef.current = acceptedNote.trim();
    setAccepted(true);
    try {
      localStorage.setItem('viva_interior_accepted', 'true');
    } catch {
      // ignore
    }
    sendTrack('accept', {
      eventLabel: `Proposal Confirmed by ${acceptedNameRef.current}`,
      metadata: { note: acceptedNoteRef.current, readyItems: checkedRef.current.length },
    });
    setSubmittingAccept(false);
    setShowConfirmModal(false);
  };

  const readinessPercent = Math.round((checkedItems.length / ALL_ITEM_IDS.length) * 100);

  const whatsappMessage = encodeURIComponent(
    `नमस्ते Prism Web Studio, मैं Viva Interior वेबसाइट प्रोजेक्ट (₹22,000) के बारे में बात करना चाहता/चाहती हूँ।` +
      (checkedItems.length > 0
        ? ` मेरे पास ${checkedItems.length}/${ALL_ITEM_IDS.length} डिटेल्स तैयार हैं।`
        : '')
  );

  return (
    <div className="min-h-screen bg-neutral-100 py-8 sm:py-12 px-4 sm:px-6 print:bg-white print:p-0">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-700 shadow-sm">
          <FileText className="w-3.5 h-3.5 text-neutral-950" />
          <span>Official Client Document • Viva Interior</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopyValue('link', window.location.href, 'Proposal Link')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:bg-neutral-50 transition shadow-sm"
          >
            {copiedKey === 'link' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-950 text-white text-xs font-bold hover:bg-neutral-800 transition shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Download / Print PDF</span>
          </button>
        </div>
      </div>

      {/* Main Document Sheet */}
      <article className="max-w-4xl mx-auto bg-white border border-neutral-200 rounded-xl shadow-lg overflow-hidden print:border-0 print:shadow-none print:rounded-none">
        {/* Document Header */}
        <header
          data-track-section="header"
          className="px-6 sm:px-10 md:px-12 py-8 sm:py-10 bg-neutral-950 text-white space-y-4 print:bg-white print:text-neutral-950 print:border-b print:border-neutral-300"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold tracking-wider uppercase print:bg-neutral-100 print:border-neutral-300 print:text-neutral-800">
              <Sparkles className="w-3 h-3" />
              <span>Prism Web Studio • Project Quotation</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-300 print:text-neutral-600">
              <Clock className="w-3.5 h-3.5" />
              <span>नेट कॉस्ट: ₹22,000</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Viva Interior - वेबसाइट प्रोजेक्ट की आवश्यकताएं और कोटेशन
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl print:text-neutral-700">
            नमस्ते, <strong className="text-white print:text-neutral-950">Viva Interior</strong> की वेबसाइट पर काम शुरू करने के लिए हमें आपकी तरफ से कुछ ज़रूरी चीज़ें और डिटेल्स चाहिए होंगी:
          </p>
        </header>

        <div className="px-6 sm:px-10 md:px-12 py-8 sm:py-10 space-y-10">
          {/* Interactive Readiness Bar (Hidden in Print) */}
          <div className="p-4 sm:p-5 rounded-lg bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                तैयारी चेकलिस्ट (Optional)
              </p>
              <p className="text-sm font-bold text-neutral-900 mt-0.5">
                जो डिटेल्स आपके पास तैयार हों, उन पर टिक कर सकते हैं —{' '}
                <span className="font-black">
                  {checkedItems.length}/{ALL_ITEM_IDS.length}
                </span>{' '}
                तैयार ({readinessPercent}%)
              </p>
            </div>
            <div className="w-full sm:w-44 h-2.5 bg-neutral-200 rounded-full overflow-hidden shrink-0">
              <div
                className="h-full bg-neutral-950 transition-all duration-300 rounded-full"
                style={{ width: `${readinessPercent}%` }}
              />
            </div>
          </div>

          {/* PAGE 1: आवश्यक जानकारी और सामग्री */}
          <section className="space-y-6">
            <div className="border-b-2 border-neutral-950 pb-2.5">
              <h2 className="text-xl sm:text-2xl font-black text-neutral-950">
                आवश्यक जानकारी और सामग्री
              </h2>
            </div>

            <div className="space-y-5">
              {REQUIREMENT_SECTIONS.map((sec) => (
                <div
                  key={sec.id}
                  data-track-section={sec.id}
                  className="p-5 sm:p-6 rounded-lg border border-neutral-200 bg-white hover:border-neutral-400 transition"
                >
                  <h3 className="text-base sm:text-lg font-extrabold text-neutral-950 mb-3 flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-md bg-neutral-950 text-white text-xs font-black flex items-center justify-center shrink-0 print:bg-neutral-200 print:text-neutral-950">
                      {sec.number}
                    </span>
                    <span>{sec.title}</span>
                  </h3>

                  <ul className="space-y-2.5">
                    {sec.items.map((item) => {
                      const isChecked = checkedItems.includes(item.id);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id, sec.id, item.text)}
                            className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-md hover:bg-neutral-50 transition group"
                          >
                            {isChecked ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 print:hidden" />
                            ) : (
                              <Circle className="w-5 h-5 text-neutral-300 group-hover:text-neutral-500 shrink-0 mt-0.5 print:hidden" />
                            )}
                            <span className="hidden print:inline-block mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-950 shrink-0" />
                            <span
                              className={`text-sm sm:text-base leading-relaxed ${
                                isChecked
                                  ? 'text-neutral-500 line-through decoration-neutral-400 print:no-underline print:text-neutral-800'
                                  : 'text-neutral-800'
                              }`}
                            >
                              {item.text}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* PAGE 2: वेबसाइट कॉस्ट और पेमेंट शेड्यूल */}
          <section data-track-section="pricing" className="space-y-6 pt-4 print:break-before-page">
            <div className="border-b-2 border-neutral-950 pb-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-neutral-950">
                वेबसाइट कॉस्ट और पेमेंट शेड्यूल
              </h2>
              <span className="text-sm font-bold text-neutral-700">
                कुल नेट कॉस्ट:{' '}
                <strong className="text-lg font-black text-neutral-950">₹22,000</strong>
              </span>
            </div>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              वेबसाइट बनाने का नेट कॉस्ट{' '}
              <strong className="font-black text-neutral-950">₹22,000</strong> है। पेमेंट का विवरण नीचे दिया गया है:
            </p>

            {/* Responsive Payment Schedule Table */}
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead className="bg-neutral-100 border-b border-neutral-200">
                  <tr className="text-xs sm:text-sm font-black text-neutral-900">
                    <th className="py-3.5 px-4 sm:px-5">चरण</th>
                    <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">प्रतिशत</th>
                    <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">राशि</th>
                    <th className="py-3.5 px-4 sm:px-5">विवरण</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm text-neutral-800">
                  {PAYMENT_PHASES.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() =>
                        sendTrack('pricing_row_click', {
                          eventLabel: `Clicked ${row.phase} (${row.amount})`,
                          sectionId: 'pricing',
                        })
                      }
                      className="hover:bg-neutral-50 transition cursor-pointer"
                    >
                      <td className="py-4 px-4 sm:px-5 font-bold text-neutral-950 align-top">
                        {row.phase}
                      </td>
                      <td className="py-4 px-4 sm:px-5 font-bold text-neutral-900 align-top whitespace-nowrap">
                        {row.percent}
                      </td>
                      <td className="py-4 px-4 sm:px-5 font-black text-neutral-950 align-top whitespace-nowrap">
                        {row.amount}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-neutral-700 leading-relaxed align-top">
                        {row.description}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-neutral-950 text-white print:bg-neutral-100 print:text-neutral-950">
                    <td className="py-3.5 px-4 sm:px-5 font-black">कुल योग</td>
                    <td className="py-3.5 px-4 sm:px-5 font-black">100%</td>
                    <td className="py-3.5 px-4 sm:px-5 font-black">₹22,000</td>
                    <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-neutral-300 print:text-neutral-700">
                      नेट वेबसाइट डेवलपमेंट कॉस्ट
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* महत्वपूर्ण नोट */}
            <div
              data-track-section="important-note"
              className="p-4 sm:p-5 rounded-lg bg-amber-50 border border-amber-200 text-sm sm:text-base text-amber-950 leading-relaxed"
            >
              <strong className="font-black">महत्वपूर्ण नोट:</strong> डोमेन का एक्सेस हमारे पास पहले से है। वेबसाइट बनने के बाद होस्टिंग और किसी भी थर्ड-पार्टी टूल/सर्विस का पेमेंट आपको अलग से करना होगा।
            </div>
          </section>

          {/* संपर्क और विवरण भेजने का माध्यम */}
          <section data-track-section="send-details" className="space-y-5 pt-2">
            <div className="border-b border-neutral-200 pb-2">
              <h2 className="text-xl font-black text-neutral-950">
                संपर्क और विवरण भेजने का माध्यम
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              आप ये सभी डिटेल्स यहाँ WhatsApp पर या ईमेल (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => handleCtaClick('cta_email', `Clicked email ${CONTACT_EMAIL}`)}
                className="font-bold text-neutral-950 underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              ) पर भेज सकते हैं। डिटेल्स और एडवांस मिलते ही हम काम शुरू कर देंगे।
            </p>

            {/* Interactive Action Cards (Hidden in Print) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 print:hidden">
              <a
                href={`https://wa.me/91${CONTACT_PHONE}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCtaClick('cta_whatsapp', 'Clicked WhatsApp CTA')}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp पर भेजें</span>
              </a>

              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                onClick={() => handleCtaClick('cta_call', `Clicked Call ${CONTACT_PHONE}`)}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-bold transition shadow-sm"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>कॉल: {CONTACT_PHONE}</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Viva Interior Website Details')}`}
                onClick={() => handleCtaClick('cta_email', `Clicked Email Button ${CONTACT_EMAIL}`)}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-bold transition shadow-sm"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Email करें</span>
              </a>
            </div>

            {/* Confirm / Accept Proposal Box (Hidden in Print) */}
            <div className="p-5 sm:p-6 rounded-lg border border-neutral-200 bg-neutral-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              {accepted ? (
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-7 h-7 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-black text-neutral-950">
                      कोटेशन कन्फर्म हो गया है — धन्यवाद!
                    </p>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      हमारी टीम जल्द ही WhatsApp पर आपसे कनेक्ट करेगी।
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-sm font-black text-neutral-950">
                      प्रोजेक्ट शुरू करने के लिए तैयार हैं?
                    </p>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      नीचे क्लिक करके कोटेशन कन्फर्म करें — हमें तुरंत नोटिफिकेशन मिल जाएगा।
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sendTrack('open_confirm_modal', { eventLabel: 'Opened Confirm Modal' });
                      setShowConfirmModal(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-bold transition shrink-0 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>कोटेशन कन्फर्म करें</span>
                  </button>
                </>
              )}
            </div>

            {/* Signature Footer */}
            <div className="pt-6 border-t border-neutral-200 text-sm text-neutral-800 space-y-1">
              <p>धन्यवाद,</p>
              <p className="text-base font-black text-neutral-950 pt-2">Prism Web Studio</p>
              <p className="font-semibold text-neutral-700">संपर्क: {CONTACT_PHONE}</p>
              <p className="text-neutral-600">{CONTACT_EMAIL}</p>
            </div>
          </section>
        </div>
      </article>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-xl border border-neutral-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div>
              <h3 className="text-lg font-black text-neutral-950">
                Viva Interior कोटेशन कन्फर्म करें
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                कुल कॉस्ट: ₹22,000 (पहला चरण एडवांस: ₹6,600)
              </p>
            </div>

            <form onSubmit={handleAcceptSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-neutral-700 block mb-1">
                  आपका नाम
                </label>
                <input
                  type="text"
                  value={acceptedName}
                  onChange={(e) => setAcceptedName(e.target.value)}
                  placeholder="जैसे: Rahul Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-neutral-950"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-700 block mb-1">
                  कोई सवाल या नोट (Optional)
                </label>
                <textarea
                  rows={3}
                  value={acceptedNote}
                  onChange={(e) => setAcceptedNote(e.target.value)}
                  placeholder="जैसे: कल तक Logo और photos भेज दूंगा..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-neutral-950"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-neutral-300 text-sm font-bold text-neutral-700 hover:bg-neutral-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingAccept}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-bold transition"
                >
                  {submittingAccept ? 'Saving...' : 'Confirm & Proceed'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
