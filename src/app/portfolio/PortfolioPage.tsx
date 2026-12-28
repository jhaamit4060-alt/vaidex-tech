'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { projects, clientProjects, internalProducts } from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ExternalLink, Building2, FlaskConical, Filter, X } from 'lucide-react';

type FilterType = 'all' | 'client' | 'internal';

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'client') return project.isClientProject;
    if (activeFilter === 'internal') return !project.isClientProject;
    return true;
  });

  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All Work', count: projects.length },
    { value: 'client', label: 'Client Projects', count: clientProjects.length },
    { value: 'internal', label: 'Internal Products', count: internalProducts.length },
  ];

  return (
    <>
      {/* Unified Dark Navy Hero */}
      <section
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-[#0B1120] text-white overflow-hidden"
        aria-labelledby="portfolio-hero-heading"
      >
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="absolute -top-32 right-1/4 w-[520px] h-[520px] rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-purple-600/15 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
              Selected Work
            </span>
            <h1
              id="portfolio-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white mb-5"
            >
              Shipped Systems &amp;{' '}
              <span className="text-brand-300">Client Case Studies</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Production software built for real businesses — GST ERPs, CRMs, e-commerce storefronts, booking platforms, and internal SaaS tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-200/80 dark:border-neutral-800 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Showing <strong className="text-neutral-900 dark:text-white">{filteredProjects.length}</strong> projects
            </span>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project type filters">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap',
                    activeFilter === filter.value
                      ? 'bg-[#0B1120] dark:bg-brand-600 text-white shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/80 dark:hover:bg-neutral-800'
                  )}
                  aria-pressed={activeFilter === filter.value}
                >
                  {filter.label}
                  <span className="ml-1.5 opacity-75">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] dark:bg-neutral-950" aria-labelledby="projects-list-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="projects-list-heading" className="sr-only">
            Project Gallery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group scroll-mt-32 flex"
              >
                <div className="flex flex-col w-full rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300">
                  <Link href={`/portfolio/${project.id}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      {project.thumbnail && (
                        <Image
                          src={project.thumbnail}
                          alt={`${project.title} screenshot`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-white/95 dark:bg-neutral-950/90 text-[11px] font-semibold text-neutral-900 dark:text-white inline-flex items-center gap-1 shadow-xs">
                          {project.isClientProject ? (
                            <>
                              <Building2 className="h-3 w-3 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                              Client
                            </>
                          ) : (
                            <>
                              <FlaskConical className="h-3 w-3 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                              Product
                            </>
                          )}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-sm text-[11px] font-mono text-white">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                        {project.category}
                      </p>
                      <Link href={`/portfolio/${project.id}`} className="block">
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      {project.impact && (
                        <div className="pt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          ✓ {project.impact}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[11px] font-medium text-neutral-600 dark:text-neutral-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                        <Link
                          href={`/portfolio/${project.id}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:gap-2.5 transition-all"
                        >
                          Case Study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                          >
                            Live Site
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <Filter className="h-12 w-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                No projects found
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Try switching filters to view all shipped work.
              </p>
              <Button variant="ghost" onClick={() => setActiveFilter('all')}>
                Show All Projects
                <X className="h-4 w-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Dark Navy Closing CTA */}
      <section className="relative py-20 lg:py-24 bg-[#0B1120] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/15 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Have a Similar Project in Mind?
          </h2>
          <p className="text-base text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
            Tell us what you need built and we&apos;ll share a realistic scope, architecture approach, and timeline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="gap-2 min-w-[200px]">
              <Link href="/contact">
                Send Project Brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="min-w-[200px] border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/industries">Browse by Industry</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
