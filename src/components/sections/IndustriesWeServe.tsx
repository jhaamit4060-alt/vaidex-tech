'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { industries } from '@/data/industries';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ArrowRight } from 'lucide-react';

const industryIcons: Record<string, string> = {
  healthcare: 'heart-pulse',
  hospitality: 'building2',
  education: 'graduation-cap',
  'retail-ecommerce': 'store',
  'real-estate': 'home',
  'professional-services': 'briefcase',
};

const industryImages: Record<string, string> = {
  healthcare: '/images/dental-clinic.png',
  hospitality: '/images/kgb-hotels.png',
  education: '/images/industry-education.jpg',
  'retail-ecommerce': '/images/ambica-silver-house.png',
  'real-estate': '/images/industry-real-estate.jpg',
  'professional-services': '/images/industry-consulting.jpg',
};

export function IndustriesWeServe() {
  return (
    <section
      className="py-20 lg:py-28 bg-white dark:bg-neutral-950 border-t border-neutral-200/60 dark:border-neutral-800/80"
      aria-labelledby="industries-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-14 lg:mb-16"
        >
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-4">
            Industries We Serve
          </span>
          <h2
            id="industries-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-5 tracking-tight"
          >
            Deep Expertise Across <span className="gradient-text">Key Sectors</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Solutions tailored to the real workflows, compliance standards, and growth levers of your industry.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {industries.map((industry, index) => {
            const imageSrc = industryImages[industry.slug];

            return (
              <motion.article
                key={industry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    {imageSrc && (
                      <Image
                        src={imageSrc}
                        alt={industry.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 dark:bg-neutral-950/90 text-brand-600 dark:text-brand-400 flex items-center justify-center shadow-md">
                      <Icon name={industryIcons[industry.slug]} className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {industry.name}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                        {industry.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-sm font-semibold text-brand-600 dark:text-brand-400">
                      <span className="inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                        Explore Solutions
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 text-center"
        >
          <Button variant="outline" size="lg" asChild className="gap-2">
            <Link href="/industries">
              Explore All Industries
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
