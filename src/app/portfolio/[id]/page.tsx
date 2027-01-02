import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import {
  generateMetadata as buildSeoMetadata,
  siteConfig,
  generateProjectSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Building2,
  FlaskConical,
  Layers,
  Target,
  Lightbulb,
  TrendingUp,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map(project => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    return buildSeoMetadata({
      title: 'Case Study Not Found',
      description: 'The requested case study could not be found.',
      noIndex: true,
    });
  }

  const metaDescription = project.impact
    ? `${project.description} Impact: ${project.impact}.`.slice(0, 160)
    : project.description.slice(0, 160);

  return buildSeoMetadata({
    title: `${project.title} — Case Study`,
    description: metaDescription,
    canonical: `/portfolio/${project.id}`,
    ogTitle: `${project.title} — Case Study | ${siteConfig.name}`,
    ogDescription: metaDescription,
    ogImage: project.thumbnail || siteConfig.ogImage,
    keywords: [
      project.title,
      project.category,
      ...project.technologies,
      'software case study',
    ],
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { id } = await params;
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  const structuredData = [
    generateProjectSchema({
      name: project.title,
      description: project.description,
      url: `${siteConfig.url}/portfolio/${project.id}`,
      image: project.thumbnail ? `${siteConfig.url}${project.thumbnail}` : undefined,
      datePublished: project.year,
      author: siteConfig.name,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Portfolio', url: `${siteConfig.url}/portfolio` },
      { name: project.title, url: `${siteConfig.url}/portfolio/${project.id}` },
    ]),
  ];

  return (
    <article className="bg-white dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Header */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/5"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="px-3.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-xs font-semibold">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-xs font-medium">
              {project.isClientProject ? (
                <>
                  <Building2 className="w-3.5 h-3.5 text-brand-500" />
                  Client: {project.clientName || 'Enterprise Partner'}
                </>
              ) : (
                <>
                  <FlaskConical className="w-3.5 h-3.5 text-purple-500" />
                  Proprietary Product
                </>
              )}
            </span>
            <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 text-xs font-mono">
              {project.year}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.1] mb-6">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <Button size="lg" asChild className="gap-2">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit Live Application
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
            <Button size="lg" variant="outline" asChild className="gap-2">
              <Link href="/contact">
                Build Something Similar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Showcase Image */}
      {project.thumbnail && (
        <section className="py-12 lg:py-16 bg-neutral-50 dark:bg-neutral-900/40 border-b border-neutral-200 dark:border-neutral-800">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl bg-white dark:bg-neutral-950">
              <div className="bg-neutral-100 dark:bg-neutral-900 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-xs font-mono text-neutral-500 truncate">
                  {project.liveUrl || `${project.id}.vaidextech.com`}
                </span>
              </div>
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Case Study Breakdown */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">
                <Layers className="w-4 h-4" />
                Project Overview
              </div>
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.overview}
              </p>
            </div>

            {project.challenge && (
              <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider mb-3">
                  <Target className="w-4 h-4" />
                  The Challenge
                </div>
                <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            )}

            {project.solution && (
              <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">
                  <Lightbulb className="w-4 h-4" />
                  Engineered Solution
                </div>
                <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            )}

            {project.impact && (
              <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60">
                <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-3">
                  <TrendingUp className="w-4 h-4" />
                  Business Impact
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {project.impact}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 dark:text-white mb-4">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-700 text-white">
              <h2 className="text-lg font-bold mb-2">Need a system like this?</h2>
              <p className="text-sm text-white/85 leading-relaxed mb-5">
                Get 100% code ownership, milestone-based delivery, and zero per-user SaaS fees.
              </p>
              <Button
                variant="secondary"
                className="w-full bg-white text-brand-700 hover:bg-neutral-100"
                asChild
              >
                <Link href="/contact">Request Architecture Scope</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section className="py-12 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevProject ? (
            <Link
              href={`/portfolio/${prevProject.id}`}
              className="group flex items-center gap-3 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-brand-500/50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-brand-500 transition-colors" />
              <div>
                <p className="text-xs text-neutral-500">Previous Case Study</p>
                <p className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                  {prevProject.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/portfolio/${nextProject.id}`}
              className="group flex items-center justify-end gap-3 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-brand-500/50 transition-colors text-right"
            >
              <div>
                <p className="text-xs text-neutral-500">Next Case Study</p>
                <p className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-500 transition-colors" />
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
