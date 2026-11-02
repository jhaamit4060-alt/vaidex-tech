'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { industries } from '@/data/industries';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ArrowRight, CheckCircle, Target, Lightbulb, Building2 } from 'lucide-react';

const industryIcons: Record<string, string> = {
  healthcare: 'heart-pulse',
  hospitality: 'building2',
  education: 'graduation-cap',
  'retail-ecommerce': 'store',
  'real-estate': 'home',
  'professional-services': 'briefcase',
};

const industryColors = {
  healthcare: 'from-red-500 to-red-600',
  hospitality: 'from-amber-500 to-amber-600',
  education: 'from-blue-500 to-blue-600',
  'retail-ecommerce': 'from-green-500 to-green-600',
  'real-estate': 'from-indigo-500 to-indigo-600',
  'professional-services': 'from-purple-500 to-purple-600',
};

export function IndustriesPage() {
  return (
    <>
      <section className="relative py-24 lg:py-36 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="industries-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Industries We Serve
            </span>
            <h1 id="industries-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
              Deep Expertise Across <br />
              <span className="gradient-text">Key Sectors</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
              We understand the unique challenges, regulations, and opportunities in each industry. Our solutions are built with domain knowledge, not just technical skills.
            </p>
          </motion.div>
        </div>
      </section>

      {industries.map((industry, index) => (
        <motion.section
          key={industry.id}
          id={industry.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 lg:py-28 bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800"
          aria-labelledby={`${industry.slug}-heading`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start mb-16 lg:mb-20">
              <div className="lg:col-span-1">
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${industryColors[industry.slug as keyof typeof industryColors]})` }}>
                    <Icon name={industryIcons[industry.slug]} className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h2 id={`${industry.slug}-heading`} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
                    {industry.name}
                  </h2>
                  <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {industry.description}
                  </p>

                  <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                      Typical Challenges
                    </h3>
                    <ul className="space-y-3" role="list">
                      {industry.challenges.slice(0, 5).map((challenge, ci) => (
                        <li key={ci} className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                          <Icon name="target" className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: industryColors[industry.slug as keyof typeof industryColors].split(' ')[0].replace('from-', 'text-').replace('to-', '') }} aria-hidden="true" />
                          <span className="text-sm text-neutral-700 dark:text-neutral-300">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <Button variant="outline" size="lg" asChild className="w-full gap-2" style={{ borderColor: industryColors[industry.slug as keyof typeof industryColors].split(' ')[0].replace('from-', 'border-'), color: industryColors[industry.slug as keyof typeof industryColors].split(' ')[0].replace('from-', 'text-') }}>
                      <Link href={industry.ctaHref}>
                        {industry.ctaText}
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <Card variant="outlined" padding="lg" className="h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${industryColors[industry.slug as keyof typeof industryColors]})` }}>
                        <Icon name="lightbulb" className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">How We Help</h3>
                        <ul className="space-y-2" role="list">
                          {industry.solutions.slice(0, 5).map((solution, si) => (
                            <li key={si} className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                              <Icon name="check-circle" className="h-4 w-4 flex-shrink-0" style={{ color: industryColors[industry.slug as keyof typeof industryColors].split(' ')[0].replace('from-', 'text-') }} aria-hidden="true" />
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                >
                  <Card variant="outlined" padding="lg" className="h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${industryColors[industry.slug as keyof typeof industryColors]})` }}>
                        <Icon name="building2" className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">Relevant Services</h3>
                        <div className="flex flex-wrap gap-2">
                          {industry.relevantServices.map((serviceId, si) => (
                            <span key={si} className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
                              {serviceId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <Card variant="elevated" padding="lg" className="h-full md:col-span-2">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">Example Use Cases</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {industry.useCases.map((useCase, ui) => (
                        <div key={ui} className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                          <p className="text-sm text-neutral-700 dark:text-neutral-300">{useCase}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.article>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      <section className="py-20 lg:py-28 bg-neutral-900 dark:bg-neutral-950 relative overflow-hidden" aria-labelledby="industry-cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/10 via-transparent to-purple-600/10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 id="industry-cta-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Don&apos;t See Your Industry?
            </h2>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
              The principles of good software — reliability, usability, scalability — apply everywhere. Let&apos;s discuss your unique challenges and see how we can help.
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
    </>
  );
}