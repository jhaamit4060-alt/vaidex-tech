import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validation';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'hello@techvantage.io';
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Contact Form <onboarding@resend.dev>';

function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  const { Resend } = require('resend');
  return new Resend(process.env.RESEND_API_KEY);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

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
                <td style="padding: 12px 0; color: #1f2937;">${data.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Company</td>
                <td style="padding: 12px 0; color: #1f2937;">${data.companyName || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Email</td>
                <td style="padding: 12px 0; color: #1f2937;"><a href="mailto:${data.email}" style="color: #4f46e5;">${data.email}</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Phone</td>
                <td style="padding: 12px 0; color: #1f2937;">${data.phone}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Industry</td>
                <td style="padding: 12px 0; color: #1f2937;">${getIndustryLabel(data.industry)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Service</td>
                <td style="padding: 12px 0; color: #1f2937;">${getServiceLabel(data.service)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Budget</td>
                <td style="padding: 12px 0; color: #1f2937;">${getBudgetLabel(data.budget)}</td>
              </tr>
            </table>
            <div style="margin-top: 24px;">
              <h3 style="color: #374151; margin-bottom: 12px;">Project Description</h3>
              <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${data.description}</div>
            </div>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
              Submitted from TechVantage Solutions website contact form.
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

Project Description:
${data.description}

---
Submitted from TechVantage Solutions website contact form.
    `;

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        subject: `New Project Enquiry: ${data.fullName} - ${getServiceLabel(data.service)}`,
        html: emailHtml,
        text: emailText,
        replyTo: data.email,
      });
    } else {
      console.log('Contact form submission (email not sent - RESEND_API_KEY not configured):', data);
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been sent successfully. We\'ll get back to you within 24 hours.',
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
  const options: Record<string, string> = {
    'healthcare': 'Healthcare & Clinics',
    'hospitality': 'Hospitality & Hotels',
    'education': 'Education & Coaching',
    'retail-ecommerce': 'Retail & E-commerce',
    'real-estate': 'Real Estate',
    'professional-services': 'Professional Services',
    'other': 'Other',
  };
  return options[value] || value;
}

function getServiceLabel(value: string): string {
  const options: Record<string, string> = {
    'business-automation': 'Business Automation & CRM',
    'custom-software': 'Custom Software & SaaS Development',
    'website-ecommerce': 'Website & E-commerce Solutions',
    'ai-solutions': 'AI-Powered Business Solutions',
    'api-development': 'API Development & Integration',
    'other': 'Other',
  };
  return options[value] || value;
}

function getBudgetLabel(value: string): string {
  const options: Record<string, string> = {
    'below-10k': 'Below ₹10,000',
    '10k-25k': '₹10,000 – ₹25,000',
    '25k-50k': '₹25,000 – ₹50,000',
    '50k-100k': '₹50,000 – ₹1,00,000',
    '100k-300k': '₹1,00,000 – ₹3,00,000',
    'above-300k': 'Above ₹3,00,000',
  };
  return options[value] || value;
}