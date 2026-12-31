'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Activity,
  Clock,
  Eye,
  Flame,
  MousePointerClick,
  Printer,
  RefreshCw,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Smartphone,
  Monitor,
  Tablet,
  MapPin,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';
import type { ProposalAnalyticsSummary } from '@/lib/proposal-db';

const SECTION_LABELS: Record<string, string> = {
  header: 'Header / Title',
  branding: '1. ब्रांडिंग और बेसिक डिटेल्स',
  contact: '2. कॉन्टैक्ट और सोशल मीडिया',
  services: '3. सर्विसेज़ और लोकेशन',
  projects: '4. प्रोजेक्ट्स फोटो और वीडियो',
  reviews: '5. क्लाइंट रिव्यू',
  pricing: 'वेबसाइट कॉस्ट व पेमेंट (₹22,000)',
  'important-note': 'महत्वपूर्ण नोट',
  'send-details': 'संपर्क और विवरण भेजें',
};

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${rem}s`;
}

function formatTime(iso?: string): string {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return iso;
  }
}

function DeviceIcon({ type }: { type?: string }) {
  if (type === 'Mobile') return <Smartphone className="w-3.5 h-3.5 text-neutral-600" />;
  if (type === 'Tablet') return <Tablet className="w-3.5 h-3.5 text-neutral-600" />;
  return <Monitor className="w-3.5 h-3.5 text-neutral-600" />;
}

export default function ProposalAnalyticsDashboard({
  initialData,
  proposalPath,
}: {
  initialData: ProposalAnalyticsSummary;
  proposalPath: string;
}) {
  const [data, setData] = useState<ProposalAnalyticsSummary>(initialData);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/proposal-track?slug=${encodeURIComponent(data.slug)}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [data.slug]);

  const copyShareLink = async () => {
    try {
      const fullUrl = `${window.location.origin}${proposalPath}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const sectionEntries = Object.entries(SECTION_LABELS).map(([key, label]) => ({
    key,
    label,
    seconds: Number(data.sectionTotals[key] || 0),
  }));
  const maxSectionSeconds = Math.max(1, ...sectionEntries.map((s) => s.seconds));

  const tempStyle =
    data.totals.leadTemperature === 'HOT'
      ? 'bg-emerald-600 text-white'
      : data.totals.leadTemperature === 'WARM'
        ? 'bg-amber-500 text-white'
        : data.totals.leadTemperature === 'COLD'
          ? 'bg-neutral-700 text-white'
          : 'bg-neutral-200 text-neutral-700';

  return (
    <div className="min-h-screen bg-neutral-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-950 text-white text-[11px] font-bold uppercase tracking-wider">
                <Activity className="w-3 h-3" />
                Live Proposal Tracking
              </span>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black uppercase ${tempStyle}`}>
                <Flame className="w-3 h-3" />
                {data.totals.leadTemperature} ({data.totals.peakScore}/100)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
              Viva Interior — Advance Tracking Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600">
              Real-time opens, section dwell time, scroll depth, copy/print alerts, checklist readiness &amp; proposal confirmation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyShareLink}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-bold text-neutral-900 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Copy Client Link'}</span>
            </button>

            <Link
              href={proposalPath}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-bold text-neutral-900 transition"
            >
              <span>Open Proposal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* DB Status Warning if offline */}
        {!data.dbConnected && (
          <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3 text-sm text-amber-950">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
            <div>
              <p className="font-bold">Database abhi reachable nahi hai</p>
              <p className="text-xs text-amber-800 mt-0.5">
                {data.error || 'Connection error'} — Live production (Vercel) par PostgreSQL connected hone ke baad saare events automatically record aur display honge (`proposal_sessions` &amp; `proposal_events` tables auto-create ho jaate hain).
              </p>
            </div>
          </div>
        )}

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>Total Opens</span>
              <Eye className="w-4 h-4" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-neutral-950">{data.totals.sessions}</p>
            <p className="text-[11px] text-neutral-500 mt-1">
              {data.totals.uniqueVisitors} unique • {data.totals.repeatVisitors} repeat
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>Avg Active Time</span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-neutral-950">
              {formatSeconds(data.totals.avgActiveSeconds)}
            </p>
            <p className="text-[11px] text-neutral-500 mt-1">Pauses when hidden</p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>Avg Scroll</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-neutral-950">{data.totals.avgScrollDepth}%</p>
            <p className="text-[11px] text-neutral-500 mt-1">Max depth reached</p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>CTA Clicks</span>
              <MousePointerClick className="w-4 h-4" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-neutral-950">{data.totals.totalCtaClicks}</p>
            <p className="text-[11px] text-neutral-500 mt-1">WA / Call / Email</p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>Copies / PDF</span>
              <Printer className="w-4 h-4" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-neutral-950">
              {data.totals.totalCopies} / {data.totals.totalPrints}
            </p>
            <p className="text-[11px] text-neutral-500 mt-1">Text copy / Print</p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-bold mb-2">
              <span>Confirmed</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-emerald-600">{data.totals.acceptedCount}</p>
            <p className="text-[11px] text-neutral-500 mt-1">Proposal accepted</p>
          </div>
        </div>

        {/* Section Dwell Time Chart */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-neutral-950">
              Section-wise Reading Time (Client ne kis hisse par kitna time lagaya)
            </h2>
            <span className="text-xs font-semibold text-neutral-500">Total seconds across sessions</span>
          </div>

          <div className="space-y-3">
            {sectionEntries.map((sec) => {
              const pct = sec.seconds > 0 ? Math.max(4, Math.round((sec.seconds / maxSectionSeconds) * 100)) : 0;
              const isPricing = sec.key === 'pricing';
              return (
                <div key={sec.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className={`font-bold ${isPricing ? 'text-neutral-950' : 'text-neutral-700'}`}>
                      {sec.label}
                    </span>
                    <span className="font-mono font-bold text-neutral-900">
                      {formatSeconds(sec.seconds)}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isPricing ? 'bg-emerald-600' : 'bg-neutral-950'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sessions Table + Event Feed */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Sessions */}
          <div className="xl:col-span-7 bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="text-base font-black text-neutral-950">Visitor Sessions</h2>
              <span className="text-xs text-neutral-500">{data.recentSessions.length} recorded</span>
            </div>

            {data.recentSessions.length === 0 ? (
              <div className="p-10 text-center text-sm text-neutral-500">
                Abhi koi visit record nahi hui hai. Client ko link share karo: <code className="text-neutral-900 font-bold">{proposalPath}</code>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 uppercase">
                    <tr>
                      <th className="py-3 px-4">Device / Source</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Time / Scroll</th>
                      <th className="py-3 px-4">Score</th>
                      <th className="py-3 px-4">Last Seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {data.recentSessions.map((s) => (
                      <tr key={s.session_id} className="hover:bg-neutral-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5 font-bold text-neutral-900">
                            <DeviceIcon type={s.device_type} />
                            <span>{s.os} • {s.browser}</span>
                          </div>
                          <div className="text-[11px] text-neutral-500 mt-0.5">
                            Visit #{s.visit_number} • {s.source_label || 'Direct'}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-neutral-700">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span>
                              {decodeURIComponent(s.city || 'Unknown')}
                              {s.country ? `, ${s.country}` : ''}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-neutral-800">
                          <div>{formatSeconds(s.active_seconds || 0)} • {s.max_scroll_depth || 0}%</div>
                          <div className="text-[10px] text-neutral-500">
                            {Array.isArray(s.checked_items) ? s.checked_items.length : 0} ticks • {s.tab_switches || 0} switches
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full font-black text-[11px] ${
                              s.accepted
                                ? 'bg-emerald-600 text-white'
                                : (s.engagement_score || 0) >= 70
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-neutral-100 text-neutral-800'
                            }`}
                          >
                            {s.accepted ? 'ACCEPTED' : `${s.engagement_score || 0}/100`}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-neutral-500 whitespace-nowrap">
                          {formatTime(s.last_seen_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Live Events Timeline */}
          <div className="xl:col-span-5 bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="text-base font-black text-neutral-950">Activity Feed</h2>
              <span className="text-xs text-neutral-500">Latest actions</span>
            </div>

            {data.recentEvents.length === 0 ? (
              <div className="p-10 text-center text-sm text-neutral-500">
                Abhi koi activity events nahi hain.
              </div>
            ) : (
              <ul className="divide-y divide-neutral-100 max-h-[460px] overflow-y-auto">
                {data.recentEvents.map((ev) => (
                  <li key={ev.id} className="p-3.5 hover:bg-neutral-50 flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <span className="inline-flex px-1.5 py-0.5 rounded bg-neutral-100 border border-neutral-200 font-mono text-[10px] font-bold text-neutral-800 uppercase mr-1.5">
                        {ev.event_type}
                      </span>
                      <span className="font-semibold text-neutral-900 break-words">
                        {ev.event_label || ev.section_id || 'Action'}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-500 whitespace-nowrap shrink-0">
                      {formatTime(ev.created_at)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
