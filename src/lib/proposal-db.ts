import { query } from '@/lib/db';

let tablesInitialized = false;

export async function ensureProposalTables() {
  if (tablesInitialized) return;

  await query(`
    CREATE TABLE IF NOT EXISTS proposal_sessions (
      session_id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      visitor_id TEXT NOT NULL,
      visit_number INTEGER DEFAULT 1,
      device_type TEXT,
      os TEXT,
      browser TEXT,
      screen_size TEXT,
      viewport_size TEXT,
      language TEXT,
      timezone TEXT,
      referrer TEXT,
      source_label TEXT,
      city TEXT,
      region TEXT,
      country TEXT,
      ip_hash TEXT,
      user_agent TEXT,
      active_seconds INTEGER DEFAULT 0,
      max_scroll_depth INTEGER DEFAULT 0,
      tab_switches INTEGER DEFAULT 0,
      section_times JSONB DEFAULT '{}'::jsonb,
      checked_items JSONB DEFAULT '[]'::jsonb,
      cta_clicks INTEGER DEFAULT 0,
      copy_count INTEGER DEFAULT 0,
      print_count INTEGER DEFAULT 0,
      accepted BOOLEAN DEFAULT FALSE,
      accepted_name TEXT,
      accepted_note TEXT,
      accepted_at TIMESTAMPTZ,
      engagement_score INTEGER DEFAULT 0,
      first_seen_at TIMESTAMPTZ DEFAULT NOW(),
      last_seen_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS proposal_events (
      id BIGSERIAL PRIMARY KEY,
      session_id TEXT NOT NULL,
      slug TEXT NOT NULL,
      visitor_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_label TEXT,
      section_id TEXT,
      metadata JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await query(`
    CREATE INDEX IF NOT EXISTS idx_proposal_sessions_slug
    ON proposal_sessions (slug, last_seen_at DESC);
  `);

  await query(`
    CREATE INDEX IF NOT EXISTS idx_proposal_events_slug
    ON proposal_events (slug, created_at DESC);
  `);

  tablesInitialized = true;
}

export function calculateEngagementScore(session: {
  activeSeconds?: number;
  maxScrollDepth?: number;
  visitNumber?: number;
  checkedCount?: number;
  ctaClicks?: number;
  copyCount?: number;
  printCount?: number;
  accepted?: boolean;
  pricingSeconds?: number;
}): number {
  let score = 0;
  const active = session.activeSeconds || 0;
  const scroll = session.maxScrollDepth || 0;
  const pricing = session.pricingSeconds || 0;

  score += Math.min(25, Math.round(active / 6)); // up to 25 pts for 150s+
  score += Math.min(20, Math.round(scroll / 5)); // up to 20 pts for 100% scroll
  score += Math.min(15, Math.round(pricing / 2)); // up to 15 pts for 30s+ on pricing
  score += Math.min(10, Math.max(0, (session.visitNumber || 1) - 1) * 5); // repeat visits
  score += Math.min(15, (session.checkedCount || 0) * 2); // checklist readiness ticks
  score += Math.min(20, (session.ctaClicks || 0) * 10); // WhatsApp/Email/Call
  score += Math.min(10, (session.copyCount || 0) * 5); // copied text/price
  score += Math.min(10, (session.printCount || 0) * 10); // printed/saved PDF
  if (session.accepted) score = 100;

  return Math.min(100, score);
}

export interface ProposalAnalyticsSummary {
  slug: string;
  dbConnected: boolean;
  error?: string;
  totals: {
    sessions: number;
    uniqueVisitors: number;
    repeatVisitors: number;
    avgActiveSeconds: number;
    avgScrollDepth: number;
    totalCtaClicks: number;
    totalPrints: number;
    totalCopies: number;
    acceptedCount: number;
    peakScore: number;
    leadTemperature: 'HOT' | 'WARM' | 'COLD' | 'NO DATA';
  };
  sectionTotals: Record<string, number>;
  recentSessions: any[];
  recentEvents: any[];
}

export async function getProposalAnalytics(slug: string): Promise<ProposalAnalyticsSummary> {
  try {
    await ensureProposalTables();

    const [sessionsRes, eventsRes] = await Promise.all([
      query(
        `SELECT * FROM proposal_sessions
         WHERE slug = $1
         ORDER BY last_seen_at DESC
         LIMIT 100`,
        [slug]
      ),
      query(
        `SELECT id, session_id, visitor_id, event_type, event_label, section_id, metadata, created_at
         FROM proposal_events
         WHERE slug = $1
         ORDER BY created_at DESC
         LIMIT 120`,
        [slug]
      ),
    ]);

    const sessions = sessionsRes.rows;
    const events = eventsRes.rows;

    const uniqueVisitorsSet = new Set<string>();
    const repeatVisitorsSet = new Set<string>();
    let totalActive = 0;
    let totalScroll = 0;
    let totalCta = 0;
    let totalPrints = 0;
    let totalCopies = 0;
    let acceptedCount = 0;
    let peakScore = 0;
    const sectionTotals: Record<string, number> = {};

    for (const s of sessions) {
      uniqueVisitorsSet.add(s.visitor_id);
      if ((s.visit_number || 1) > 1) repeatVisitorsSet.add(s.visitor_id);
      totalActive += Number(s.active_seconds || 0);
      totalScroll += Number(s.max_scroll_depth || 0);
      totalCta += Number(s.cta_clicks || 0);
      totalPrints += Number(s.print_count || 0);
      totalCopies += Number(s.copy_count || 0);
      if (s.accepted) acceptedCount += 1;
      if (Number(s.engagement_score || 0) > peakScore) {
        peakScore = Number(s.engagement_score || 0);
      }
      const st = s.section_times || {};
      if (typeof st === 'object') {
        for (const [key, val] of Object.entries(st)) {
          sectionTotals[key] = (sectionTotals[key] || 0) + Number(val || 0);
        }
      }
    }

    const leadTemperature: ProposalAnalyticsSummary['totals']['leadTemperature'] =
      sessions.length === 0
        ? 'NO DATA'
        : acceptedCount > 0 || peakScore >= 70
          ? 'HOT'
          : peakScore >= 35
            ? 'WARM'
            : 'COLD';

    return {
      slug,
      dbConnected: true,
      totals: {
        sessions: sessions.length,
        uniqueVisitors: uniqueVisitorsSet.size,
        repeatVisitors: repeatVisitorsSet.size,
        avgActiveSeconds: sessions.length ? Math.round(totalActive / sessions.length) : 0,
        avgScrollDepth: sessions.length ? Math.round(totalScroll / sessions.length) : 0,
        totalCtaClicks: totalCta,
        totalPrints,
        totalCopies,
        acceptedCount,
        peakScore,
        leadTemperature,
      },
      sectionTotals,
      recentSessions: sessions,
      recentEvents: events,
    };
  } catch (err: any) {
    return {
      slug,
      dbConnected: false,
      error: err?.message || 'Database connection unavailable',
      totals: {
        sessions: 0,
        uniqueVisitors: 0,
        repeatVisitors: 0,
        avgActiveSeconds: 0,
        avgScrollDepth: 0,
        totalCtaClicks: 0,
        totalPrints: 0,
        totalCopies: 0,
        acceptedCount: 0,
        peakScore: 0,
        leadTemperature: 'NO DATA',
      },
      sectionTotals: {},
      recentSessions: [],
      recentEvents: [],
    };
  }
}
