'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { industries } from '@/data/industries';
import { Card } from '@/components/ui/Card';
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

export function IndustriesWeServe() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-neutral-950" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Industries We Serve
          </span>
          <h2 id="industries-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
            Deep Expertise Across <span className="gradient-text">Key Industries</span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We understand the unique challenges, regulations, and opportunities in each industry. Our solutions are built with domain knowledge, not just technical skills.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {industries.map((industry, index) => (
            <motion.article
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Link href={`/industries#${industry.slug}`} className="group">
                <Card variant="interactive" padding="lg" className="h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 dark:bg-brand-900/10 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

                  <div className="relative z-10 space-y-5">
                    <div className="relative z-10 w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Icon name={industryIcons[industry.slug]} className="h-6 w-6 text-brand-600 dark:text-brand-400 group-hover:text-white" aria-hidden="true" />
                    </div>

                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {industry.name}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {industry.description}
                    </p>

                    <ul className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
                      {industry.challenges.slice(0, 3).map((challenge, ci) => (
                        <li key={ci} className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400 mt-2" />
                          {challenge}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 flex items-center gap-2 text-brand-600 dark:text-brand-400 font-medium group-hover:gap-3 transition-all duration-200">
                      <span>Explore Solutions</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Button variant="outline" size="lg" asChild className="gap-2">
            <Link href="/industries">
              View All Industries
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-8 rounded-3xl bg-neutral-900 dark:bg-white text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white dark:text-neutral-900 mb-4">
            Don&apos;t see your industry?
          </h3>
          <p className="text-neutral-300 dark:text-neutral-600 mb-6 max-w-xl mx-auto">
            The principles of good software — reliability, usability, scalability — apply everywhere. Let&apos;s discuss your unique challenges.
          </p>
          <Button size="lg" asChild className="gap-2">
            <Link href="/contact">
              Start a Conversation
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}