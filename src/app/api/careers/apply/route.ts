import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { createJobApplication, getAllJobApplications, getJobBySlug } from '@/lib/jobs';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { siteConfig } from '@/config/site';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || siteConfig.email;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Careers <onboarding@resend.dev>';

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
      const html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1f2937;">
          <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 24px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 20px;">New Job Application: ${escapeHtml(job.title)}</h1>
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

      await resend.emails
        .send({
          from: FROM_EMAIL,
          to: TO_EMAIL,
          subject: `New Application: ${application.fullName} — ${job.title}`,
          html,
          replyTo: application.email,
        })
        .catch(() => {});
    }

    return NextResponse.json(
      {
        success: true,
        application,
        message: 'Application submitted successfully! Our team will review your profile and reach out.',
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
