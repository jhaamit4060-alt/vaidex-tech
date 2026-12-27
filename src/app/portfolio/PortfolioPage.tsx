'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { projects, clientProjects, internalProducts } from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, ExternalLink, Building2, FlaskConical, Filter, X } from 'lucide-react';

type FilterType = 'all' | 'client' | 'internal';

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'client') return project.isClientProject;
    if (activeFilter === 'internal') return !project.isClientProject;
    return true;
  });

  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All Projects', count: projects.length },
    { value: 'client', label: 'Client Projects', count: clientProjects.length },
    { value: 'internal', label: 'Internal Products', count: internalProducts.length },
  ];

  return (
    <>
      <section className="relative py-20 lg:py-28 xl:py-32 bg-white dark:bg-neutral-950 overflow-hidden" aria-labelledby="portfolio-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-transparent to-purple-500/8 dark:from-indigo-500/4 dark:to-purple-500/4" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '80px 80px' }} aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-6">
              Selected Work
            </span>
            <h1 id="portfolio-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white mb-6">
              Projects That <span className="gradient-text">Matter</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
              Real projects for real businesses. Each one solved a specific problem and delivered measurable outcomes. No template work — only custom solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800" aria-labelledby="filter-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
          >
            <h2 id="filter-heading" className="text-2xl font-bold text-neutral-900 dark:text-white">
              Filter Projects
            </h2>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project type filters">
              {filters.map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    activeFilter === filter.value
                      ? 'bg-brand-600 text-white shadow-glow'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-950/30 hover:text-brand-600 dark:hover:text-brand-400'
                  )}
                  aria-pressed={activeFilter === filter.value}
                >
                  {filter.label}
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-white/20 dark:bg-white/10">
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-950" aria-labelledby="projects-list-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 xl:gap-8">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group scroll-mt-28"
              >
                <Link
                  href={`/portfolio/${project.id}`}
                  className="block h-full"
                >
                  <Card variant="interactive" padding="none" className="h-full overflow-hidden relative bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                      <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 animate-shimmer" aria-hidden="true" />
                      {project.thumbnail && (
                        <Image
                          src={project.thumbnail}
                          alt={`${project.title} - ${project.category} project screenshot`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                          placeholder="blur"
                          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                      
                      {/* Top badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur text-xs font-semibold text-neutral-900 dark:text-white shadow-sm">
                            {project.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {project.isClientProject && (
                            <span className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur text-xs font-semibold text-neutral-900 dark:text-white shadow-sm flex items-center gap-1.5">
                              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Client
                            </span>
                          )}
                          {!project.isClientProject && (
                            <span className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur text-xs font-semibold text-purple-600 dark:text-purple-400 shadow-sm flex items-center gap-1.5">
                              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                              Product
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom info bar */}
                      <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-sm font-medium">
                            {project.year}
                          </span>
                        </div>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-white/20 backdrop-blur text-white hover:bg-white/30 transition-colors"
                            aria-label={`Visit ${project.title} live site`}
                            onClick={e => e.stopPropagation()}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>

                      {project.impact && (
                        <div className="px-3 py-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          ✓ Outcome: {project.impact}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.slice(0, 5).map(tech => (
                          <span key={tech} className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-600 dark:text-neutral-400">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-500 dark:text-neutral-500">
                            +{project.technologies.length - 5} more
                          </span>
                        )}
                      </div>

                      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <span className="text-sm font-medium text-brand-600 dark:text-brand-400 group-hover:underline flex items-center gap-1">
                          View Details
                          <ArrowRight className="h-3.5 w-3.5 inline-block transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        {project.liveUrl && (
                          <span className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            Live Site
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <Filter className="h-12 w-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                No projects found
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Try adjusting your filters or browse all projects.
              </p>
              <Button variant="ghost" onClick={() => setActiveFilter('all')}>
                Show All Projects
                <X className="h-4 w-4 ml-2" aria-hidden="true" />
              </Button>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Looking for a specific type of project or industry?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="outline" size="lg" asChild className="gap-2">
                <Link href="/industries">Browse by Industry</Link>
              </Button>
              <Button variant="ghost" size="lg" asChild className="gap-2">
                <Link href="/#trusted-by">View Client Network</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}