'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { featuredProjects } from '@/data/projects';
import type { Project } from '@/types';
import { Button } from '@/components/ui/Button';
import { ExternalLink, ArrowRight, Building2, Sparkles } from 'lucide-react';

function ProjectInterfaceMockup({ project }: { project: Project }) {
  if (project.id === 'leadify-crm') {
    return (
      <div className="w-full h-full bg-neutral-900 p-4 font-sans text-xs flex flex-col justify-between text-neutral-300 select-none">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white tracking-wide">Leadify Pipeline</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 text-[10px] font-mono">₹4.2Cr Deals</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="p-2.5 rounded-lg bg-neutral-800/90 border border-neutral-700/60">
            <div className="text-[10px] text-neutral-400 font-medium">New Leads</div>
            <div className="text-base font-bold text-white mt-0.5">34</div>
            <div className="mt-1.5 h-1 w-full bg-neutral-700 rounded-full overflow-hidden">
              <div className="h-full bg-brand-500 w-3/4 rounded-full" />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-neutral-800/90 border border-neutral-700/60">
            <div className="text-[10px] text-neutral-400 font-medium">In Discussion</div>
            <div className="text-base font-bold text-white mt-0.5">18</div>
            <div className="mt-1.5 h-1 w-full bg-neutral-700 rounded-full overflow-hidden">
              <div className="h-full bg-amber-400 w-1/2 rounded-full" />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-neutral-800/90 border border-neutral-700/60">
            <div className="text-[10px] text-neutral-400 font-medium">Closed Won</div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">₹84L</div>
            <div className="mt-1.5 h-1 w-full bg-neutral-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 w-4/5 rounded-full" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-1">
          <span>Automated WhatsApp Sync</span>
          <span className="text-emerald-400 font-mono">Real-time Connected</span>
        </div>
      </div>
    );
  }

  if (project.id === 'dental-healthcare') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-sky-950 to-neutral-900 p-4 font-sans text-xs flex flex-col justify-between text-neutral-200 select-none">
        <div className="flex items-center justify-between border-b border-sky-800/40 pb-2">
          <span className="font-semibold text-white tracking-wide">Dr. Nikhil Dental Practice</span>
          <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px]">Instant Booking</span>
        </div>
        <div className="space-y-2 my-auto">
          <div className="p-2.5 rounded-lg bg-sky-900/30 border border-sky-700/40">
            <div className="text-white font-medium text-xs">Modern Dental Implants &amp; Smile Design</div>
            <div className="text-[10px] text-sky-200 mt-0.5">Specialized care with painless precision surgery</div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 p-2 rounded-md bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] text-sky-300">Appointment Slot</span>
              <div className="text-white font-bold text-xs mt-0.5">Today 4:30 PM</div>
            </div>
            <div className="flex-1 p-2 rounded-md bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] text-emerald-300">Patient Rating</span>
              <div className="text-white font-bold text-xs mt-0.5">4.9 / 5.0 (180+)</div>
            </div>
          </div>
        </div>
        <div className="text-[10px] text-sky-300/80">Digital Patient Consultation Platform</div>
      </div>
    );
  }

  if (project.id === 'kas-laddoo') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-amber-950 to-neutral-900 p-4 font-sans text-xs flex flex-col justify-between text-amber-100 select-none">
        <div className="flex items-center justify-between border-b border-amber-800/40 pb-2">
          <span className="font-bold text-amber-300">KAS&apos;s Laddoo</span>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">E-Commerce</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-auto">
          <div className="p-2.5 rounded-lg bg-amber-900/40 border border-amber-700/40 text-center">
            <div className="font-semibold text-white text-xs">Besan Laddoo (500g)</div>
            <div className="text-amber-400 font-bold text-xs mt-1">₹450</div>
            <span className="inline-block mt-1 px-2 py-0.5 bg-amber-500 text-black text-[9px] font-bold rounded">Buy Now</span>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-900/40 border border-amber-700/40 text-center">
            <div className="font-semibold text-white text-xs">Motichoor Gift Box</div>
            <div className="text-amber-400 font-bold text-xs mt-1">₹680</div>
            <span className="inline-block mt-1 px-2 py-0.5 bg-amber-500 text-black text-[9px] font-bold rounded">Buy Now</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-amber-300/80">
          <span>Razorpay &amp; WhatsApp Integration</span>
          <span className="text-emerald-400 font-mono">Pan-India Delivery</span>
        </div>
      </div>
    );
  }

  if (project.id === 'mindora') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-purple-950 to-neutral-900 p-4 font-sans text-xs flex flex-col justify-between text-indigo-200 select-none">
        <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
          <span className="font-bold text-white">Mindora Wellness</span>
          <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px]">Digital Platform</span>
        </div>
        <div className="space-y-2 my-auto">
          <div className="p-2.5 rounded-lg bg-purple-900/30 border border-purple-700/40">
            <div className="flex justify-between items-center mb-1">
              <span className="text-white font-medium text-xs">Daily Mood Check-in</span>
              <span className="text-purple-300 text-[10px]">7-Day Streak 🔥</span>
            </div>
            <div className="flex justify-between text-[10px] text-neutral-300 mt-2">
              <span className="px-2 py-1 bg-white/10 rounded">Calm 😊</span>
              <span className="px-2 py-1 bg-white/10 rounded">Focused 🎯</span>
              <span className="px-2 py-1 bg-white/10 rounded">Grateful ✨</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-indigo-300/80">
          <span>Private Local Storage</span>
          <span className="text-purple-300 font-mono">Mindfulness Engine</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-neutral-950 p-4 font-sans text-xs flex flex-col justify-between text-neutral-300 select-none">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
        <span className="font-semibold text-white">{project.title}</span>
        <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 text-[10px] font-mono">Live</span>
      </div>
      <div className="my-auto space-y-2">
        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
          <div className="font-medium text-white text-xs">{project.category}</div>
          <div className="text-[10px] text-neutral-400 mt-1 line-clamp-2">{project.description}</div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px] text-neutral-500">
        <span>Verified Client Deployment</span>
        <span className="text-brand-400 font-mono">{project.year}</span>
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  const projectsList = featuredProjects;

  return (
    <section
      className="py-20 lg:py-32 bg-neutral-50/70 dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Selected Work
          </span>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Projects That <span className="gradient-text">Matter</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Real software systems and digital experiences engineered for real businesses. Each project addresses specific operational requirements and delivers measurable results.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, index) => {
            const hostDomain = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : `${project.id}.com`;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex flex-col h-full rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-brand-500/40 dark:hover:border-brand-500/40 transition-all duration-300 overflow-hidden"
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

                {/* Interface Preview Display */}
                <div className="aspect-video relative overflow-hidden bg-neutral-900">
                  <ProjectInterfaceMockup project={project} />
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
                        href={`/portfolio#${project.id}`}
                        className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                      >
                        Overview →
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
              View All Projects &amp; Products
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
