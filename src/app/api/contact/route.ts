import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactFormSchema, budgetOptions, industryOptions, serviceOptions } from '@/lib/validation';
import { siteConfig } from '@/config/site';
import { createContactEnquiry } from '@/lib/enquiries';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || siteConfig.email;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Contact Form <onboarding@resend.dev>';

// Simple in-memory rate limiter (per server instance)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  return new Resend(process.env.RESEND_API_KEY);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many requests. Please wait a few minutes before submitting again.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check: bots often fill hidden `website` field
    if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Your message has been sent successfully. We'll get back to you within 24 hours.",
        },
        { status: 200 }
      );
    }

    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Persist enquiry directly to MongoDB (contact_enquiries) for the Admin Panel
    await createContactEnquiry({
      fullName: data.fullName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      industry: getIndustryLabel(data.industry),
      service: getServiceLabel(data.service),
      budget: getBudgetLabel(data.budget),
      preferredSlot: data.preferredSlot,
      description: data.description,
    }).catch(err => {
      console.error('Failed to persist contact enquiry:', err);
    });

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Contact Form Submission</title>
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 30px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Project Enquiry</h1>
          </div>
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151; width: 150px;">Full Name</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(data.fullName)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Company</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(data.companyName || 'Not provided')}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Email</td>
                <td style="padding: 12px 0; color: #1f2937;"><a href="mailto:${escapeHtml(data.email)}" style="color: #4f46e5;">${escapeHtml(data.email)}</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Phone</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(data.phone)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Industry</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(getIndustryLabel(data.industry))}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Service</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(getServiceLabel(data.service))}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Budget</td>
                <td style="padding: 12px 0; color: #1f2937;">${escapeHtml(getBudgetLabel(data.budget))}</td>
              </tr>
              ${
                data.preferredSlot
                  ? `<tr>
                      <td style="padding: 12px 0; font-weight: 600; color: #374151;">Preferred Call Slot</td>
                      <td style="padding: 12px 0; color: #4f46e5; font-weight: 600;">${escapeHtml(data.preferredSlot)}</td>
                    </tr>`
                  : ''
              }
            </table>
            <div style="margin-top: 24px;">
              <h3 style="color: #374151; margin-bottom: 12px;">Project Description</h3>
              <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(data.description)}</div>
            </div>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
              Submitted from ${escapeHtml(siteConfig.name)} website contact form.
            </div>
          </div>
        </body>
      </html>
    `;

    const emailText = `
New Project Enquiry

Full Name: ${data.fullName}
Company: ${data.companyName || 'Not provided'}
Email: ${data.email}
Phone: ${data.phone}
Industry: ${getIndustryLabel(data.industry)}
Service: ${getServiceLabel(data.service)}
Budget: ${getBudgetLabel(data.budget)}
${data.preferredSlot ? `Preferred Call Slot: ${data.preferredSlot}\n` : ''}
Project Description:
${data.description}

---
Submitted from ${siteConfig.name} website contact form.
    `;

    const confirmationHtml = `
      <!DOCTYPE html>
      <html>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 28px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">We received your enquiry, ${escapeHtml(data.fullName)}!</h1>
          </div>
          <div style="background: #f9fafb; padding: 28px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
            <p>Thank you for reaching out to <strong>${escapeHtml(siteConfig.name)}</strong>.</p>
            <p>Our engineering lead is reviewing your requirements for <strong>${escapeHtml(getServiceLabel(data.service))}</strong> and will get back to you within 24 hours${
              data.preferredSlot ? ` (noting your preferred call slot: <strong>${escapeHtml(data.preferredSlot)}</strong>)` : ''
            }.</p>
            <p style="margin-top: 20px; font-size: 14px; color: #6b7280;">
              Need urgent assistance? Reply directly to this email or reach us at ${escapeHtml(siteConfig.phone)}.
            </p>
          </div>
        </body>
      </html>
    `;

    const resend = getResend();
    if (resend) {
      await Promise.allSettled([
        resend.emails.send({
          from: FROM_EMAIL,
          to: TO_EMAIL,
          subject: `New Project Enquiry: ${data.fullName} - ${getServiceLabel(data.service)}`,
          html: emailHtml,
          text: emailText,
          replyTo: data.email,
        }),
        resend.emails.send({
          from: FROM_EMAIL,
          to: data.email,
          subject: `We received your enquiry — ${siteConfig.name}`,
          html: confirmationHtml,
          replyTo: TO_EMAIL,
        }),
      ]);
    } else {
      console.log('Contact form submission (email not sent - RESEND_API_KEY not configured):', {
        ...data,
        website: undefined,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully. We'll get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while processing your request. Please try again later.',
      },
      { status: 500 }
    );
  }
}

function getIndustryLabel(value: string): string {
  return industryOptions.find(o => o.value === value)?.label || value;
}

function getServiceLabel(value: string): string {
  return serviceOptions.find(o => o.value === value)?.label || value;
}

function getBudgetLabel(value: string): string {
  return budgetOptions.find(o => o.value === value)?.label || value;
}
