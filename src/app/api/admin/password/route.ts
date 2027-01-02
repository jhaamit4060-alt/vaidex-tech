import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminPasswordStatus,
  isAdminAuthenticated,
  updateAdminPassword,
  verifyAdminPassword,
} from '@/lib/admin-auth';

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters')
      .max(128, 'Password is too long'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: 'New password and confirmation do not match',
    path: ['confirmPassword'],
  });

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const status = await getAdminPasswordStatus();
  return NextResponse.json(status);
}

export async function POST(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        { message: firstError || 'Validation failed' },
        { status: 400 }
      );
    }

    const isCurrentValid = await verifyAdminPassword(parsed.data.currentPassword);
    if (!isCurrentValid) {
      return NextResponse.json(
        { message: 'Current password is incorrect.' },
        { status: 400 }
      );
    }

    const { updatedAt } = await updateAdminPassword(parsed.data.newPassword);
    const token = createSessionToken();
    const response = NextResponse.json({
      success: true,
      source: 'database',
      updatedAt,
      message: 'Admin password updated in MongoDB! Active immediately across all environments.',
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to update password' },
      { status: 500 }
    );
  }
}
