'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { serviceDivisions } from '@/data/services';
import { ArrowRight, Bot, Cpu, Database, Globe, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const divisionIconMap: Record<string, typeof Database> = {
  'business-automation': Database,
  'custom-software': Cpu,
  'website-ecommerce': Globe,
  'ai-solutions': Bot,
};

const divisionImages: Record<string, string> = {
  'business-automation': '/images/Dark Mode Leads Pipeline CRM Dashboard.png',
  'custom-software': '/images/Software Developement.png',
  'website-ecommerce': '/images/3D E-Commerce Shopping Experience.png',
  'ai-solutions': '/images/Isometric AI Automation Workflow.png',
};

export function ServicesPreview() {
  return (
    <section
      className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-neutral-950 border-t border-neutral-200/60 dark:border-neutral-800/80 relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-14 lg:mb-16"
        >
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-4">
            Core Engineering Divisions
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-5 tracking-tight"
          >
            Four Divisions. One Mission: <span className="gradient-text">Your Growth.</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Enterprise-grade software, CRM automation, high-speed web platforms, and practical AI — engineered under one roof.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {serviceDivisions.map((division, index) => {
            const IconComponent = divisionIconMap[division.id] || Layers;
            const imageSrc = divisionImages[division.id];

            return (
              <motion.article
                key={division.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col h-full"
              >
                <Link
                  href={`/solutions#${division.id}`}
                  className="group h-full flex flex-col justify-between bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-200/50 dark:border-neutral-800/80 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    {/* Visual Header */}
                    {imageSrc && (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                        <Image
                          src={imageSrc}
                          alt={division.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 dark:bg-neutral-950/90 text-brand-600 dark:text-brand-400 flex items-center justify-center shadow-md">
                          <IconComponent className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="absolute bottom-3 right-3 text-xs font-mono font-bold tracking-wider text-white/90 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                          {division.number}
                        </span>
                      </div>
                    )}

                    {/* Concise Copy */}
                    <div className="p-6 space-y-2.5">
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug">
                        {division.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                        {division.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/80">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 group-hover:gap-2.5 transition-all">
                      Explore
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
                      {division.services.length} services
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-12 text-center"
        >
          <Button size="xl" variant="outline" asChild className="gap-2">
            <Link href="/solutions">
              Explore All Solutions &amp; Architectures
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
