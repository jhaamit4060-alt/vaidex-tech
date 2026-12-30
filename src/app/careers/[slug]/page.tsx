import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getJobBySlug } from '@/lib/jobs';
import {
  generateMetadata as buildSeoMetadata,
  siteConfig,
  generateJobPostingSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { JobApplicationForm } from '@/components/careers/JobApplicationForm';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Briefcase,
  Building2,
  Calendar,
  IndianRupee,
  Tag,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return buildSeoMetadata({
      title: 'Role Not Found',
      description: 'This job opening is no longer available.',
      noIndex: true,
    });
  }

  return buildSeoMetadata({
    title: `${job.title} — Careers`,
    description: job.summary,
    canonical: `/careers/${job.slug}`,
  });
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const structuredData = [
    generateJobPostingSchema(job),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Careers', url: `${siteConfig.url}/careers` },
      { name: job.title, url: `${siteConfig.url}/careers/${job.slug}` },
    ]),
  ];

  return (
    <div className="bg-white dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Header */}
      <header className="pt-28 pb-12 lg:pt-36 lg:pb-14 border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-7"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Open Roles
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              {job.department}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">
              {job.workMode}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 font-medium">
              <Briefcase className="w-3.5 h-3.5" />
              {job.employmentType}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12] mb-5">
            {job.title}
          </h1>

          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mb-6">
            {job.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-500" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-500" />
              Experience: {job.experience}
            </span>
            {job.salaryRange && (
              <span className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-white">
                <IndianRupee className="w-4 h-4 text-brand-500" />
                {job.salaryRange.replace(/^₹/, '')}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-neutral-400" />
              Posted{' '}
              {new Date(job.createdAt).toLocaleDateString('en-IN', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Body + Application Form */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <MarkdownRenderer content={job.description} />

              {job.skills.length > 0 && (
                <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white mb-3">
                    <Tag className="w-4 h-4 text-brand-500" />
                    Key Skills &amp; Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <JobApplicationForm
                jobSlug={job.slug}
                jobTitle={job.title}
                applyUrl={job.applyUrl}
              />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
