import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getBusinessProfile, saveBusinessProfile } from '@/lib/business-profile';

const businessProfileSchema = z.object({
  companyName: z.string().min(2, 'Company name is required').max(120),
  tagline: z.string().max(200).optional(),
  email: z.string().max(160).optional(),
  phone: z.string().max(60).optional(),
  website: z.string().max(200).optional(),
  address: z.string().max(400).optional(),
  gstin: z.string().max(30).optional(),
  pan: z.string().max(20).optional(),
  bankAccountName: z.string().max(120).optional(),
  bankName: z.string().max(120).optional(),
  bankAccountNumber: z.string().max(60).optional(),
  bankIfsc: z.string().max(30).optional(),
  upiId: z.string().max(120).optional(),
  signatoryName: z.string().max(120).optional(),
  signatoryTitle: z.string().max(120).optional(),
  defaultPaymentTerms: z.string().max(1000).optional(),
  defaultNotes: z.string().max(1000).optional(),
});

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const profile = await getBusinessProfile();
  return NextResponse.json({ profile });
}

export async function PUT(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = businessProfileSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        { message: firstError || 'Validation failed' },
        { status: 400 }
      );
    }

    const profile = await saveBusinessProfile(parsed.data);
    return NextResponse.json({ profile });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to save business profile' },
      { status: 500 }
    );
  }
}
