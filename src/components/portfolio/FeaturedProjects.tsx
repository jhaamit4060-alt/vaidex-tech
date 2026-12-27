'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import type { Project } from '@/types';
import { Button } from '@/components/ui/Button';
import { ExternalLink, ArrowRight, Building2, Sparkles } from 'lucide-react';

// Curated featured projects for homepage - 4 projects representing different domains
const HOMEPAGE_FEATURED_IDS = [
  'kyra-enterprises',            // GST Billing & Inventory ERP
  'ambica-silver-house',         // B2C + B2B Wholesale E-commerce
  'pinnacle-grid-nfc',           // NFC / Digital Identity SaaS
  'sri-ganesh-residency',        // Hospitality Direct Booking
] as const;

const featuredProjects = projects.filter(p => HOMEPAGE_FEATURED_IDS.includes(p.id as typeof HOMEPAGE_FEATURED_IDS[number]));

export function FeaturedProjects() {
  return (
    <section
      className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-neutral-950 border-t border-neutral-200/60 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-4">
            Selected Work
          </span>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-5 tracking-tight"
          >
            Projects That <span className="gradient-text">Matter</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Real software systems and digital experiences engineered for real businesses — built for speed, reliability, and measurable ROI.
          </p>
        </motion.div>

        {/* Projects Grid - 2x2 on desktop, 2-col tablet, 1-col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-7 lg:gap-9">
          {featuredProjects.map((project, index) => {
            const hostDomain = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : `${project.id}.com`;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col h-full rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              >
                {/* Browser Mockup Header */}
                <div className="bg-neutral-100 dark:bg-neutral-950 px-3.5 py-2.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex-1 max-w-[190px] mx-2 px-2 py-0.5 rounded bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 truncate text-center">
                    {hostDomain}
                  </div>
                  <div className="w-2.5 h-2.5" />
                </div>

                {/* Project Image Preview */}
                <div className="aspect-video relative overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  {project.thumbnail && (
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} - ${project.category} project screenshot`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-medium">
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400 font-medium">
                        {project.isClientProject ? (
                          <>
                            <Building2 className="h-3 w-3" />
                            Client Work
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3 text-brand-500" />
                            Proprietary Product
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {project.impact && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <span>✓</span>
                        <span>{project.impact}</span>
                      </div>
                    )}
                  </div>

                  {/* Technologies tags */}
                  <div className="pt-2">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 4).map((tech, ti) => (
                        <span
                          key={ti}
                          className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[11px] font-medium text-neutral-600 dark:text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-100 dark:border-neutral-800">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                        >
                          Visit Live Application
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-neutral-400">Production Deployed</span>
                      )}

                      <Link
                        href={`/portfolio/${project.id}`}
                        className="text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                      >
                        Case Study →
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 text-center"
        >
          <Button size="xl" variant="outline" asChild className="gap-2">
            <Link href="/portfolio">
              View All Projects
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
