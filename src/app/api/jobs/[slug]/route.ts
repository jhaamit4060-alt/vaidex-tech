import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { deleteJob, getJobBySlug, updateJob } from '@/lib/jobs';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { revalidateSiteContent } from '@/lib/revalidate';

const updateJobSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  slug: z.string().max(200).optional(),
  department: z.string().min(2).max(80).optional(),
  location: z.string().min(2).max(120).optional(),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']).optional(),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']).optional(),
  experience: z.string().min(1).max(80).optional(),
  salaryRange: z.string().max(120).optional(),
  summary: z.string().min(10).max(500).optional(),
  description: z.string().min(20).optional(),
  skills: z.array(z.string()).optional(),
  applyUrl: z
    .string()
    .max(500)
    .optional()
    .refine(val => !val || /^https?:\/\//i.test(val), {
      message: 'External apply URL must start with http:// or https://',
    }),
  status: z.enum(['draft', 'open', 'closed']).optional(),
  featured: z.boolean().optional(),
});

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const isAdmin = await isAdminAuthenticated();
  const job = await getJobBySlug(slug, isAdmin);
  if (!job) {
    return NextResponse.json({ message: 'Job posting not found' }, { status: 404 });
  }
  return NextResponse.json({ job });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { slug } = await params;
    const body = await request.json();
    const parsed = updateJobSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        { message: firstError || 'Validation failed', errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await updateJob(slug, parsed.data);
    if (!updated) {
      return NextResponse.json({ message: 'Job posting not found' }, { status: 404 });
    }
    revalidateSiteContent({ jobSlug: updated.slug, previousJobSlug: slug });
    return NextResponse.json({ job: updated });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to update job posting' },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await params;
  const deleted = await deleteJob(slug);
  if (!deleted) {
    return NextResponse.json({ message: 'Job posting not found' }, { status: 404 });
  }
  revalidateSiteContent({ previousJobSlug: slug });
  return NextResponse.json({ success: true });
}
