import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createJob, getAllJobs, getOpenJobs } from '@/lib/jobs';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { revalidateSiteContent } from '@/lib/revalidate';

const createJobSchema = z.object({
  title: z.string().min(3, 'Job title must be at least 3 characters').max(200),
  slug: z.string().max(200).optional(),
  department: z.string().min(2, 'Department is required').max(80),
  location: z.string().min(2, 'Location is required').max(120),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']),
  experience: z.string().min(1, 'Experience range is required').max(80),
  salaryRange: z.string().max(120).optional(),
  summary: z.string().min(10, 'Summary must be at least 10 characters').max(500),
  description: z.string().min(20, 'Description must be at least 20 characters'),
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

export async function GET(request: NextRequest) {
  const includeAll = request.nextUrl.searchParams.get('all') === '1';
  if (includeAll) {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const jobs = await getAllJobs();
    return NextResponse.json({ jobs });
  }

  const jobs = await getOpenJobs();
  return NextResponse.json({ jobs });
}

export async function POST(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createJobSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        {
          message: firstError || 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const job = await createJob(parsed.data);
    revalidateSiteContent({ jobSlug: job.slug });
    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to create job posting' },
      { status: 500 }
    );
  }
}
