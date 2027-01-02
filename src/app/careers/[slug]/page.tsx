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
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Code2,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Direct Founder Review',
    detail: 'Every application is read by an engineer — response within 48 hours.',
  },
  {
    step: '02',
    title: 'Practical Deep-Dive',
    detail: '45-min walkthrough of systems you have built — no trick whiteboard puzzles.',
  },
  {
    step: '03',
    title: 'Leadership & Culture Chat',
    detail: '30-min conversation on product vision, ownership, and growth track.',
  },
  {
    step: '04',
    title: 'Fast Offer & Kickoff',
    detail: 'Transparent offer letter with remote-first onboarding from Day 1.',
  },
];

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

  const metaDescription = `${job.summary} (${job.workMode} • ${job.experience} • ${job.location})`.slice(0, 160);

  return buildSeoMetadata({
    title: `${job.title} (${job.workMode}) — Careers`,
    description: metaDescription,
    canonical: `/careers/${job.slug}`,
    ogTitle: `${job.title} — ${job.workMode} | ${siteConfig.name} Careers`,
    ogDescription: metaDescription,
    keywords: [job.title, job.department, job.workMode, job.location, ...job.skills],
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

  const postedFormatted = new Date(job.createdAt).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-neutral-50/70 dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Premium Dark Executive Hero */}
      <header className="relative pt-28 pb-14 lg:pt-36 lg:pb-16 bg-[#0B1120] text-white border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(99,102,241,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(16,185,129,0.12),transparent_50%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Open Roles
            </Link>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Actively Hiring • 48h Response
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              {job.department}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 font-medium">
              {job.workMode}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 font-medium">
              <Briefcase className="w-3.5 h-3.5" />
              {job.employmentType}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-5 max-w-4xl">
            {job.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mb-10">
            {job.summary}
          </p>

          {/* 4-Card Role Snapshot Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                Location
              </p>
              <p className="text-sm font-bold text-white mt-1.5">{job.location}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                Experience
              </p>
              <p className="text-sm font-bold text-white mt-1.5">{job.experience}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                Compensation
              </p>
              <p className="text-sm font-bold text-emerald-300 mt-1.5">
                {job.salaryRange ? `₹${job.salaryRange.replace(/^₹/, '')}` : 'Competitive + Growth'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                Posted On
              </p>
              <p className="text-sm font-bold text-white mt-1.5">{postedFormatted}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Application Sidebar */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Role Details, Skills & Hiring Process */}
            <div className="lg:col-span-7 space-y-6">
              {/* Role Description Card */}
              <div className="p-6 sm:p-8 lg:p-9 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
                <MarkdownRenderer content={job.description} />
              </div>

              {/* Key Skills Card */}
              {job.skills.length > 0 && (
                <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-4">
                    <Code2 className="w-4 h-4" />
                    Core Stack &amp; Skills
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map(skill => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-500" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Transparent 4-Step Hiring Process */}
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      How We Hire
                    </p>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-white mt-0.5">
                      Fast, Respectful 4-Step Process
                    </h2>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    No Unpaid Assignments
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {HIRING_STEPS.map(item => (
                    <div
                      key={item.step}
                      className="p-4 rounded-xl bg-neutral-50/80 dark:bg-neutral-950/60 border border-neutral-200/80 dark:border-neutral-800"
                    >
                      <span className="text-[11px] font-mono font-bold text-brand-600 dark:text-brand-400">
                        STEP {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-white mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Application Card */}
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
