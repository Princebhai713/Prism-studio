import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendEmail } from '@/lib/brevo';
import { siteConfig } from '@/lib/site-config';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || siteConfig.emails.business;

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, error: 'Invalid request payload' },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const phoneDigits = rawPhone.replace(/\D/g, '');
  const service =
    typeof body.service === 'string' && body.service.trim()
      ? body.service.trim()
      : 'Web Development';
  const source =
    typeof body.source === 'string' && body.source.trim()
      ? body.source.trim()
      : 'Hero Quick Quote';

  if (!name) {
    return NextResponse.json(
      { success: false, error: 'Name is required' },
      { status: 400 }
    );
  }

  if (phoneDigits.length < 10) {
    return NextResponse.json(
      { success: false, error: 'Please provide a valid 10-digit phone number' },
      { status: 400 }
    );
  }

  let dbSaved = false;

  try {
    await query(
      `INSERT INTO analytics_leads (full_name, phone, form_type, project_type, source, raw_data, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        name,
        rawPhone,
        'quick_quote',
        service,
        source,
        JSON.stringify({ name, phone: rawPhone, service, source }),
        'new',
      ]
    );
    dbSaved = true;
  } catch (analyticsErr) {
    console.error('[Quick Lead] Failed to insert into analytics_leads table:', analyticsErr);
  }

  const telHref = rawPhone.replace(/[^+\d]/g, '') || phoneDigits;
  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 28px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">⚡ New Quick Quote Lead</h2>
      <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0; width: 150px;">Name</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Phone</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
            <a href="tel:${escapeHtml(telHref)}" style="color: #0f172a; font-weight: 700; text-decoration: underline;">${escapeHtml(rawPhone)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Service Requested</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(service)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569;">Source</td>
          <td style="padding: 10px 14px; color: #0f172a;">${escapeHtml(source)}</td>
        </tr>
      </table>
    </div>
  `;

  let emailSent = false;
  try {
    const emailResult = await sendEmail({
      to: ADMIN_EMAIL,
      subject: `⚡ Quick Quote Lead: ${name} (${service})`,
      htmlContent: adminHtml,
    });
    emailSent = Boolean(
      emailResult && !('skipped' in emailResult && emailResult.skipped)
    );
  } catch (emailErr) {
    console.error('[Quick Lead] Admin email dispatch failed:', emailErr);
  }

  if (!dbSaved && !emailSent) {
    return NextResponse.json(
      { success: false, error: 'Unable to record lead right now' },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Lead received successfully',
  });
}
