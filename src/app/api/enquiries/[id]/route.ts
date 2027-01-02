import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { deleteContactEnquiry, updateContactEnquiry } from '@/lib/enquiries';

const updateEnquirySchema = z.object({
  status: z.enum(['new', 'contacted', 'quoted', 'won', 'closed']).optional(),
  notes: z.string().max(2000).optional(),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = updateEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: 'Invalid enquiry update.' }, { status: 400 });
    }

    const updated = await updateContactEnquiry(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ message: 'Enquiry not found.' }, { status: 404 });
    }
    return NextResponse.json({ enquiry: updated });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to update enquiry' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteContactEnquiry(id);
  if (!deleted) {
    return NextResponse.json({ message: 'Enquiry not found.' }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
