import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getAllContactEnquiries } from '@/lib/enquiries';

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const enquiries = await getAllContactEnquiries();
  return NextResponse.json({ enquiries });
}
