import type { Metadata } from 'next';
import Link from 'next/link';
import { getOpenJobs } from '@/lib/jobs';
import {
  generateMetadata as buildSeoMetadata,
  siteConfig,
  generateCollectionPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { CareersListClient } from '@/components/careers/CareersListClient';
import { Button } from '@/components/ui/Button';
import { Rocket, Code2, Globe2, Sparkles, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildSeoMetadata({
  title: 'Careers — Remote Software & AI Engineering Jobs',
  description:
    'Join VaidexTech to build production CRMs, AI workflow agents, and SaaS platforms. Explore remote-first engineering, design, and growth roles in India.',
  canonical: '/careers',
  keywords: [
    'remote software engineer jobs India',
    'Next.js TypeScript careers',
    'AI automation engineer jobs',
    'VaidexTech careers',
  ],
});

const cultureHighlights = [
  {
    icon: Code2,
    title: 'Ship Real Systems',
    description: 'Work directly on production CRMs, AI agents, and SaaS platforms — zero busywork.',
  },
  {
    icon: Rocket,
    title: 'High Ownership',
    description: 'Collaborate directly with founders and clients from architecture to launch.',
  },
  {
    icon: Globe2,
    title: 'Remote-First & Async',
    description: 'Focused deep-work culture measured by outcomes, not hours spent in meetings.',
  },
  {
    icon: Sparkles,
    title: 'Modern AI-Native Stack',
    description: 'Next.js, TypeScript, PostgreSQL, LLM agents, and modern cloud infrastructure.',
  },
];

export default async function CareersPage() {
  const jobs = await getOpenJobs();

  const structuredData = [
    generateCollectionPageSchema({
      name: `Careers at ${siteConfig.name}`,
      description:
        'Open engineering, AI automation, design, and growth roles at VaidexTech.',
      url: `${siteConfig.url}/careers`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Careers', url: `${siteConfig.url}/careers` },
    ]),
  ];

  return (
    <div className="bg-white dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="relative pt-28 pb-14 lg:pt-36 lg:pb-20 border-b border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-5">
              We&apos;re Hiring Builders
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white mb-5">
              Build Software That <span className="gradient-text">Actually Matters</span>
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Join a founder-led engineering team crafting custom CRMs, AI workflow systems, and high-impact web platforms for fast-growing businesses.
            </p>
          </div>

          {/* Culture Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {cultureHighlights.map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-neutral-50/80 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-bold text-neutral-900 dark:text-white mb-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section id="open-roles" className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
              Open Positions
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1.5">
              Filter by department, work mode, or search for your skills.
            </p>
          </div>

          <CareersListClient jobs={jobs} />

          {/* General Application CTA */}
          <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-700 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                Don&apos;t see a role that fits?
              </h3>
              <p className="text-sm sm:text-base text-white/85 max-w-xl">
                We&apos;re always open to exceptional engineers, designers, and AI builders. Send us your portfolio or GitHub and tell us what you&apos;d love to build.
              </p>
            </div>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-brand-700 hover:bg-neutral-100 shrink-0 gap-2"
              asChild
            >
              <Link href="/contact">
                Send Open Application
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
