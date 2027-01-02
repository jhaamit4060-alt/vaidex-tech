import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { createJobApplication, getAllJobApplications, getJobBySlug } from '@/lib/jobs';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { siteConfig } from '@/config/site';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || siteConfig.email;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'VaidexTech HR <onboarding@resend.dev>';
const HR_FROM_EMAIL = process.env.HR_FROM_EMAIL || FROM_EMAIL;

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

const applicationSchema = z.object({
  jobSlug: z.string().min(1),
  fullName: z.string().min(2, 'Please enter your full name').max(120),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number').max(30),
  portfolioUrl: z
    .string()
    .min(5, 'Please share your resume, LinkedIn, or portfolio URL')
    .max(500)
    .refine(val => /^https?:\/\//i.test(val), {
      message: 'Resume / Portfolio link must start with http:// or https://',
    }),
  experience: z.string().min(1, 'Please enter your years of experience').max(80),
  coverNote: z.string().min(15, 'Please write a short note (at least 15 characters)').max(3000),
});

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const applications = await getAllJobApplications();
  return NextResponse.json({ applications });
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { message: 'Too many applications submitted recently. Please try again in a few minutes.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: 'Application submitted successfully! Our team will review it shortly.',
      });
    }

    const parsed = applicationSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        {
          message: firstError || 'Please check the form fields.',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const job = await getJobBySlug(parsed.data.jobSlug);
    if (!job) {
      return NextResponse.json(
        { message: 'This job opening is no longer accepting applications.' },
        { status: 404 }
      );
    }

    const application = await createJobApplication({
      ...parsed.data,
      jobTitle: job.title,
    });

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const internalHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1f2937;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #312e81 100%); padding: 24px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 20px;">New Job Application: ${escapeHtml(job.title)}</h1>
            <p style="color: #c7d2fe; margin: 6px 0 0; font-size: 13px;">Ref ID: ${escapeHtml(application.id)}</p>
          </div>
          <div style="background: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
            <p><strong>Candidate:</strong> ${escapeHtml(application.fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(application.email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(application.phone)}</p>
            <p><strong>Experience:</strong> ${escapeHtml(application.experience)}</p>
            <p><strong>Resume / Portfolio:</strong> <a href="${escapeHtml(application.portfolioUrl)}">${escapeHtml(application.portfolioUrl)}</a></p>
            <p><strong>Cover Note:</strong></p>
            <div style="background: white; padding: 14px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(application.coverNote)}</div>
          </div>
        </div>
      `;

      const candidateHrHtml = `
        <!DOCTYPE html>
        <html>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.65; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); padding: 28px; border-radius: 14px 14px 0 0;">
              <p style="color: #a5b4fc; margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;">${escapeHtml(siteConfig.name)} — HR &amp; Talent Acquisition</p>
              <h1 style="color: #ffffff; margin: 0; font-size: 22px;">We've received your application!</h1>
            </div>
            <div style="background: #ffffff; padding: 28px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 14px 14px;">
              <p style="margin-top: 0;">Hi <strong>${escapeHtml(application.fullName)}</strong>,</p>
              <p>Thank you for applying for the <strong>${escapeHtml(job.title)}</strong> role at <strong>${escapeHtml(siteConfig.name)}</strong>. This message confirms that our HR &amp; Engineering team has successfully received your application.</p>
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin: 20px 0;">
                <p style="margin: 0 0 6px; font-size: 13px; color: #475569;"><strong>Application Reference:</strong> <span style="font-family: monospace; color: #0f172a;">${escapeHtml(application.id)}</span></p>
                <p style="margin: 0 0 6px; font-size: 13px; color: #475569;"><strong>Role Applied For:</strong> ${escapeHtml(job.title)}</p>
                <p style="margin: 0; font-size: 13px; color: #475569;"><strong>Expected Response Time:</strong> Within 48 business hours</p>
              </div>
              <p style="margin-bottom: 8px;"><strong>What happens next?</strong></p>
              <ol style="margin: 0 0 20px; padding-left: 20px; color: #374151; font-size: 14px;">
                <li>Our HR &amp; engineering leads review your portfolio and experience directly.</li>
                <li>Shortlisted candidates are invited for a 45-minute practical walkthrough.</li>
                <li>Final founder &amp; culture conversation followed by a quick decision.</li>
              </ol>
              <p style="margin-bottom: 0;">Warm regards,<br /><strong>HR &amp; Talent Acquisition Team</strong><br />${escapeHtml(siteConfig.name)}<br /><span style="font-size: 13px; color: #6b7280;">${escapeHtml(siteConfig.email)} | ${escapeHtml(siteConfig.url)}</span></p>
            </div>
          </body>
        </html>
      `;

      await Promise.allSettled([
        resend.emails.send({
          from: HR_FROM_EMAIL,
          to: TO_EMAIL,
          subject: `New Application: ${application.fullName} — ${job.title}`,
          html: internalHtml,
          replyTo: application.email,
        }),
        resend.emails.send({
          from: HR_FROM_EMAIL,
          to: application.email,
          subject: `Application Received: ${job.title} — ${siteConfig.name} HR`,
          html: candidateHrHtml,
          replyTo: TO_EMAIL,
        }),
      ]);
    }

    return NextResponse.json(
      {
        success: true,
        application,
        message: `Hi ${application.fullName}, we have received your application for ${job.title}. Our HR team will review your profile and reach out within 48 hours.`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Job application error:', error);
    return NextResponse.json(
      { message: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}
