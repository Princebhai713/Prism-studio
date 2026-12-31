import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { query } from '@/lib/db';
import {
  ensureProposalTables,
  calculateEngagementScore,
  getProposalAnalytics,
} from '@/lib/proposal-db';
import { sendEmail } from '@/lib/brevo';
import { siteConfig } from '@/lib/site-config';

export const runtime = 'nodejs';

function detectSource(referrer: string): string {
  if (!referrer) return 'Direct / WhatsApp App';
  const r = referrer.toLowerCase();
  if (r.includes('whatsapp')) return 'WhatsApp';
  if (r.includes('mail.google') || r.includes('gmail')) return 'Gmail';
  if (r.includes('outlook') || r.includes('live.com')) return 'Outlook';
  if (r.includes('instagram')) return 'Instagram';
  if (r.includes('facebook') || r.includes('fb.')) return 'Facebook';
  if (r.includes('google.')) return 'Google';
  try {
    return new URL(referrer).hostname;
  } catch {
    return referrer.slice(0, 60);
  }
}

function hashIp(ip: string): string {
  const salt = process.env.ENCRYPTION_KEY || 'prism-proposal-salt';
  return crypto.createHash('sha256').update(`${ip}:${salt}`).digest('hex').slice(0, 16);
}

export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    if (!raw) {
      return NextResponse.json({ ok: false, error: 'Empty payload' }, { status: 400 });
    }
    const body = JSON.parse(raw);

    const slug = String(body.slug || '').trim().slice(0, 80);
    const sessionId = String(body.sessionId || '').trim().slice(0, 100);
    const visitorId = String(body.visitorId || '').trim().slice(0, 100);
    const eventType = String(body.eventType || 'heartbeat').trim().slice(0, 60);

    if (!slug || !sessionId || !visitorId) {
      return NextResponse.json({ ok: false, error: 'Missing required IDs' }, { status: 400 });
    }

    await ensureProposalTables();

    const city = req.headers.get('x-vercel-ip-city') || body.city || 'Unknown';
    const region = req.headers.get('x-vercel-ip-country-region') || '';
    const country = req.headers.get('x-vercel-ip-country') || '';
    const forwardedFor = req.headers.get('x-forwarded-for') || '';
    const rawIp = forwardedFor.split(',')[0]?.trim() || 'unknown';
    const ipHash = hashIp(rawIp);
    const userAgent = req.headers.get('user-agent') || '';
    const referrer = String(body.referrer || '').slice(0, 300);
    const sourceLabel = detectSource(referrer);

    const activeSeconds = Math.max(0, Math.min(86400, Number(body.activeSeconds || 0)));
    const maxScrollDepth = Math.max(0, Math.min(100, Number(body.maxScrollDepth || 0)));
    const tabSwitches = Math.max(0, Number(body.tabSwitches || 0));
    const sectionTimes: Record<string, number> =
      body.sectionTimes && typeof body.sectionTimes === 'object' ? body.sectionTimes : {};
    const checkedItems: string[] = Array.isArray(body.checkedItems)
      ? body.checkedItems.map((x: unknown) => String(x).slice(0, 80)).slice(0, 50)
      : [];
    const ctaClicks = Math.max(0, Number(body.ctaClicks || 0));
    const copyCount = Math.max(0, Number(body.copyCount || 0));
    const printCount = Math.max(0, Number(body.printCount || 0));
    const accepted = Boolean(body.accepted);
    const acceptedName = body.acceptedName ? String(body.acceptedName).slice(0, 120) : null;
    const acceptedNote = body.acceptedNote ? String(body.acceptedNote).slice(0, 1000) : null;

    // Check existing session to know whether this is a new open
    const existingRes = await query(
      `SELECT visit_number, accepted FROM proposal_sessions WHERE session_id = $1`,
      [sessionId]
    );
    const isNewSession = existingRes.rows.length === 0;
    const wasAccepted = existingRes.rows[0]?.accepted === true;

    let visitNumber = Number(body.visitNumber || 1);
    if (isNewSession) {
      const countRes = await query(
        `SELECT COUNT(*)::int AS cnt FROM proposal_sessions WHERE slug = $1 AND visitor_id = $2`,
        [slug, visitorId]
      );
      visitNumber = Number(countRes.rows[0]?.cnt || 0) + 1;
    } else {
      visitNumber = Number(existingRes.rows[0]?.visit_number || visitNumber);
    }

    const engagementScore = calculateEngagementScore({
      activeSeconds,
      maxScrollDepth,
      visitNumber,
      checkedCount: checkedItems.length,
      ctaClicks,
      copyCount,
      printCount,
      accepted,
      pricingSeconds: Number(sectionTimes.pricing || 0),
    });

    await query(
      `INSERT INTO proposal_sessions (
        session_id, slug, visitor_id, visit_number,
        device_type, os, browser, screen_size, viewport_size,
        language, timezone, referrer, source_label,
        city, region, country, ip_hash, user_agent,
        active_seconds, max_scroll_depth, tab_switches,
        section_times, checked_items, cta_clicks, copy_count, print_count,
        accepted, accepted_name, accepted_note, accepted_at,
        engagement_score, first_seen_at, last_seen_at
      ) VALUES (
        $1, $2, $3, $4,
        $5, $6, $7, $8, $9,
        $10, $11, $12, $13,
        $14, $15, $16, $17, $18,
        $19, $20, $21,
        $22::jsonb, $23::jsonb, $24, $25, $26,
        $27, $28, $29, CASE WHEN $27 THEN NOW() ELSE NULL END,
        $30, NOW(), NOW()
      )
      ON CONFLICT (session_id) DO UPDATE SET
        active_seconds = GREATEST(proposal_sessions.active_seconds, EXCLUDED.active_seconds),
        max_scroll_depth = GREATEST(proposal_sessions.max_scroll_depth, EXCLUDED.max_scroll_depth),
        tab_switches = GREATEST(proposal_sessions.tab_switches, EXCLUDED.tab_switches),
        section_times = EXCLUDED.section_times,
        checked_items = EXCLUDED.checked_items,
        cta_clicks = GREATEST(proposal_sessions.cta_clicks, EXCLUDED.cta_clicks),
        copy_count = GREATEST(proposal_sessions.copy_count, EXCLUDED.copy_count),
        print_count = GREATEST(proposal_sessions.print_count, EXCLUDED.print_count),
        accepted = proposal_sessions.accepted OR EXCLUDED.accepted,
        accepted_name = COALESCE(EXCLUDED.accepted_name, proposal_sessions.accepted_name),
        accepted_note = COALESCE(EXCLUDED.accepted_note, proposal_sessions.accepted_note),
        accepted_at = COALESCE(proposal_sessions.accepted_at, EXCLUDED.accepted_at),
        engagement_score = GREATEST(proposal_sessions.engagement_score, EXCLUDED.engagement_score),
        last_seen_at = NOW()`,
      [
        sessionId,
        slug,
        visitorId,
        visitNumber,
        String(body.deviceType || '').slice(0, 30),
        String(body.os || '').slice(0, 50),
        String(body.browser || '').slice(0, 50),
        String(body.screenSize || '').slice(0, 30),
        String(body.viewportSize || '').slice(0, 30),
        String(body.language || '').slice(0, 20),
        String(body.timezone || '').slice(0, 60),
        referrer,
        sourceLabel,
        city,
        region,
        country,
        ipHash,
        userAgent.slice(0, 400),
        activeSeconds,
        maxScrollDepth,
        tabSwitches,
        JSON.stringify(sectionTimes),
        JSON.stringify(checkedItems),
        ctaClicks,
        copyCount,
        printCount,
        accepted,
        acceptedName,
        acceptedNote,
        engagementScore,
      ]
    );

    // Log discrete events (skip verbose heartbeats to keep timeline clean)
    if (eventType !== 'heartbeat') {
      await query(
        `INSERT INTO proposal_events (
          session_id, slug, visitor_id, event_type, event_label, section_id, metadata
        ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)`,
        [
          sessionId,
          slug,
          visitorId,
          eventType,
          body.eventLabel ? String(body.eventLabel).slice(0, 160) : null,
          body.sectionId ? String(body.sectionId).slice(0, 80) : null,
          JSON.stringify(body.metadata && typeof body.metadata === 'object' ? body.metadata : {}),
        ]
      );
    }

    // Non-blocking high-signal email alerts for open, accept, or WhatsApp click
    const adminEmail = process.env.ADMIN_EMAIL || siteConfig.emails.business;
    const shouldAlert =
      (eventType === 'open' && isNewSession) ||
      (eventType === 'accept' && !wasAccepted) ||
      eventType === 'cta_whatsapp';

    if (shouldAlert) {
      const subjectMap: Record<string, string> = {
        open: `👀 [Live] ${slug} proposal opened (Visit #${visitNumber})`,
        accept: `🎉 [CONFIRMED] ${slug} proposal accepted!`,
        cta_whatsapp: `💬 [Hot Lead] WhatsApp clicked on ${slug} proposal`,
      };
      const subject = subjectMap[eventType] || `Proposal activity: ${slug}`;
      const htmlContent = `
        <div style="font-family: sans-serif; color: #111; line-height: 1.6;">
          <h2 style="margin:0 0 12px;">${subject}</h2>
          <p><strong>Client Proposal:</strong> ${slug}</p>
          <p><strong>Visit #:</strong> ${visitNumber}</p>
          <p><strong>Location:</strong> ${decodeURIComponent(city)} ${region ? `, ${region}` : ''} ${country ? `(${country})` : ''}</p>
          <p><strong>Device:</strong> ${body.deviceType || '-'} • ${body.os || '-'} • ${body.browser || '-'}</p>
          <p><strong>Source:</strong> ${sourceLabel}</p>
          <p><strong>Active Time:</strong> ${activeSeconds}s | <strong>Scroll:</strong> ${maxScrollDepth}% | <strong>Score:</strong> ${engagementScore}/100</p>
          ${acceptedName ? `<p><strong>Accepted By:</strong> ${acceptedName}</p>` : ''}
          ${acceptedNote ? `<p><strong>Note:</strong> ${acceptedNote}</p>` : ''}
          <p style="margin-top:16px;">
            <a href="${siteConfig.url}/admin/docs?slug=${encodeURIComponent(slug)}" style="background:#111;color:#fff;padding:10px 16px;text-decoration:none;border-radius:6px;">
              Open Live Tracking Dashboard
            </a>
          </p>
        </div>
      `;
      sendEmail({ to: adminEmail, subject, htmlContent }).catch((err) => {
        console.warn('[Proposal Alert] Email skipped/failed:', err?.message);
      });
    }

    return NextResponse.json({
      ok: true,
      visitNumber,
      engagementScore,
    });
  } catch (err: any) {
    console.error('[proposal-track POST] error:', err?.message || err);
    return NextResponse.json({ ok: false, error: 'Tracking temporarily unavailable' }, { status: 200 });
  }
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug') || 'viva-interior';
  const summary = await getProposalAnalytics(slug);
  return NextResponse.json(summary, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
