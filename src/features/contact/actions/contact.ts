'use server';

import { sendEmail } from '@/lib/brevo';
import { query } from '@/lib/db';
import { incrementPromoUsage } from '@/features/marketing/actions/promo';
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

/**
 * Lead Submission with Advanced CRM Intelligence & Attribution.
 */
export async function submitContactForm(formData: any, formType: string) {
  const fullName = typeof formData?.fullName === 'string' ? formData.fullName.trim() : '';
  const email = typeof formData?.email === 'string' ? formData.email.trim() : '';
  const phone = typeof formData?.phone === 'string' ? formData.phone.trim() : '';
  const phoneDigits = phone.replace(/\D/g, '');

  if (!fullName) {
    return { success: false, error: 'Please enter your full name.' };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }
  if (phoneDigits.length < 10) {
    return { success: false, error: 'Please enter a valid 10-digit phone number.' };
  }

  const sessionId = formData?.sessionId || null;
  const visitorId = formData?.visitorId || null;
  const fingerprint = formData?.fingerprint || null;
  const sessionStart = formData?.sessionStart || Date.now();
  const referrerId = formData?.referrerId || null;
  const promoCode =
    typeof formData?.applied_promo_code === 'string' && formData.applied_promo_code.trim()
      ? formData.applied_promo_code.trim().toUpperCase()
      : null;

  const projectType = typeof formData?.projectType === 'string' ? formData.projectType.trim() : '';
  const budgetRange = typeof formData?.budgetRange === 'string' ? formData.budgetRange.trim() : '';
  const intent = typeof formData?.intent === 'string' ? formData.intent.trim() : formType;
  const description = typeof formData?.description === 'string' ? formData.description.trim() : '';
  const selectedDesign =
    typeof formData?.selectedDesign === 'string' ? formData.selectedDesign.trim() : '';
  const selectedDesignCategory =
    typeof formData?.selectedDesignCategory === 'string'
      ? formData.selectedDesignCategory.trim()
      : '';
  const selectedPackage =
    typeof formData?.selectedPackage === 'string' ? formData.selectedPackage.trim() : '';

  let dbSaved = false;
  let leadId: number | undefined;

  // 1. IDENTITY STITCHING
  if (fingerprint && email) {
    await query(
      `INSERT INTO identities (fingerprint, email, phone, referrer_id, is_returning)
       VALUES ($1, $2, $3, $4, TRUE)
       ON CONFLICT (fingerprint) 
       DO UPDATE SET 
        email = COALESCE(EXCLUDED.email, identities.email),
        phone = COALESCE(EXCLUDED.phone, identities.phone),
        is_returning = TRUE`,
      [fingerprint, email, phone, referrerId]
    ).catch((e) => console.warn('Identity Stitching non-fatal error:', e));
  }

  // 2. LEAD MAPPING
  try {
    const startTime =
      typeof sessionStart === 'number'
        ? sessionStart
        : parseInt(sessionStart.toString(), 10) || Date.now();
    const goalTime = Math.max(0, Math.round((Date.now() - startTime) / 1000));

    const leadRes = await query(
      `INSERT INTO analytics_leads (
        session_id, visitor_id, full_name, email, phone, form_type, 
        project_type, budget_range, goal_completion_time, raw_data, status,
        applied_promo_code
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING id`,
      [
        sessionId,
        visitorId,
        fullName,
        email,
        phone,
        formType,
        projectType,
        budgetRange,
        goalTime,
        JSON.stringify({ ...formData, fullName, email, phone, applied_promo_code: promoCode }),
        'new',
        promoCode,
      ]
    );

    leadId = leadRes.rows[0]?.id;
    dbSaved = true;
  } catch (dbError) {
    console.error('[Contact Action] Failed to insert into analytics_leads:', dbError);
  }

  // 3. PROMO USAGE (only increment when non-empty promoCode and lead was saved)
  if (dbSaved && promoCode) {
    await incrementPromoUsage(promoCode);
  }

  // 4. EMAILS (Escaped HTML + Full Conversion Fields)
  const telHref = phone.replace(/[^+\d]/g, '') || phoneDigits;
  const formattedDescription = description
    ? escapeHtml(description).replace(/\n/g, '<br />')
    : '<em>No description provided</em>';

  const adminMailContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 28px; background: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; max-width: 640px;">
      <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">🔥 New Prism Lead Captured</h2>
      <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0; width: 160px;">Full Name</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Email</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
            <a href="mailto:${escapeHtml(email)}" style="color: #0f172a; font-weight: 600; text-decoration: underline;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Phone</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
            <a href="tel:${escapeHtml(telHref)}" style="color: #0f172a; font-weight: 700; text-decoration: underline;">${escapeHtml(phone)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Intent / Form Type</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(intent)} (${escapeHtml(formType)})</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Project Type</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(projectType || 'Not specified')}</td>
        </tr>
        ${
          selectedDesign
            ? `<tr>
                <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Selected Design</td>
                <td style="padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">
                  ${escapeHtml(selectedDesign)}${
                    selectedDesignCategory
                      ? ` <span style="color: #64748b; font-weight: 500;">(${escapeHtml(selectedDesignCategory)})</span>`
                      : ''
                  }
                </td>
              </tr>`
            : ''
        }
        ${
          selectedPackage
            ? `<tr>
                <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Selected Package</td>
                <td style="padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">${escapeHtml(selectedPackage)}</td>
              </tr>`
            : ''
        }
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Budget Range</td>
          <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(budgetRange || 'Not specified')}</td>
        </tr>
        ${
          promoCode
            ? `<tr>
                <td style="padding: 10px 14px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Promo Code</td>
                <td style="padding: 10px 14px; color: #047857; font-weight: 700; border-bottom: 1px solid #e2e8f0;">${escapeHtml(promoCode)}</td>
              </tr>`
            : ''
        }
        <tr>
          <td style="padding: 10px 14px; font-weight: 600; color: #475569; vertical-align: top;">Requirements</td>
          <td style="padding: 10px 14px; color: #0f172a; line-height: 1.6;">${formattedDescription}</td>
        </tr>
      </table>
      <p style="margin: 14px 0 0; font-size: 12px; color: #64748b;">
        ${dbSaved ? `Lead ID #${escapeHtml(leadId)} saved in your Admin Command Center.` : 'Note: Database save was unavailable; this email is the primary record.'}
      </p>
    </div>
  `;

  let dynamicMessage =
    'We have received your message and our team at Prism Web Studio will get back to you shortly.';
  if (formType === 'project') {
    dynamicMessage =
      "We're excited to hear about your new project! Our technical team will review your requirements and reach out within 24 hours to discuss the timeline and next steps.";
  } else if (formType === 'consultation') {
    dynamicMessage =
      'Thanks for requesting a free consultation! We will contact you shortly to schedule a time that works best for you to discuss your digital strategy.';
  } else if (formType === 'call') {
    dynamicMessage =
      "We have received your request for a Discovery Call. Keep an eye on your inbox—we'll be in touch soon to lock in a time.";
  } else if (formType === 'service') {
    dynamicMessage =
      'Thank you for your interest in our specialized services. Our team is reviewing your request and will get back to you with exact details.';
  } else if (formType === 'question') {
    dynamicMessage =
      'We have received your custom question. Our experts are looking into it and will get back to you with an answer as soon as possible!';
  }

  const selectionSummary = selectedDesign
    ? `${selectedDesign}${selectedDesignCategory ? ` (${selectedDesignCategory})` : ''}`
    : selectedPackage;

  const userMailContent = `
    <div style="font-family: sans-serif; padding: 30px; background: #ffffff; border-radius: 20px; border: 1px solid #e2e8f0; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f172a;">Thank you for reaching out!</h2>
      <p style="color: #475569; font-size: 16px; line-height: 1.6;">
        Hi ${escapeHtml(fullName)},
      </p>
      <p style="color: #475569; font-size: 16px; line-height: 1.6;">
        ${escapeHtml(dynamicMessage)}
      </p>
      ${
        selectionSummary
          ? `<p style="color: #0f172a; font-size: 14px; line-height: 1.5; background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px 16px; border-radius: 10px;">
              <strong>Selected ${selectedDesign ? 'Business Design' : 'Package'}:</strong> ${escapeHtml(selectionSummary)}
            </p>`
          : ''
      }
      <br/>
      <p style="color: #475569; font-size: 16px; line-height: 1.6;">
        Best Regards,<br/>
        <strong>The Prism Web Studio Team</strong>
      </p>
    </div>
  `;

  const subjectFocus = selectedDesign || selectedPackage || projectType;

  const [adminMailResult, userMailResult] = await Promise.allSettled([
    sendEmail({
      to: ADMIN_EMAIL,
      subject: `🔥 Lead: ${fullName}${subjectFocus ? ` (${subjectFocus})` : ''}`,
      htmlContent: adminMailContent,
    }),
    sendEmail({
      to: email,
      subject: 'Thank you for contacting Prism Web Studio',
      htmlContent: userMailContent,
    }),
  ]);

  if (adminMailResult.status === 'rejected') {
    console.error('[Contact Action] Admin email dispatch failed:', adminMailResult.reason);
  }
  if (userMailResult.status === 'rejected') {
    console.error('[Contact Action] User confirmation email failed:', userMailResult.reason);
  }

  const adminEmailSent =
    adminMailResult.status === 'fulfilled' &&
    Boolean(
      adminMailResult.value &&
        !('skipped' in adminMailResult.value && adminMailResult.value.skipped)
    );

  if (!dbSaved && !adminEmailSent) {
    return {
      success: false,
      error: `Unable to submit your request right now. Please call or WhatsApp ${siteConfig.phone.display}.`,
    };
  }

  return { success: true, leadId };
}
