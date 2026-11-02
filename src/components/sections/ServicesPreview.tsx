'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { serviceDivisions } from '@/data/services';
import { Card } from '@/components/ui/Card';
import { ArrowRight, Bot, Cpu, Database, Globe, Layers, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const divisionIconMap: Record<string, typeof Database> = {
  'business-automation': Database,
  'custom-software': Cpu,
  'website-ecommerce': Globe,
  'ai-solutions': Bot,
};

export function ServicesPreview() {
  return (
    <section
      className="py-20 lg:py-32 bg-neutral-50/70 dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Core Engineering Divisions
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Four Divisions. One Mission: <span className="gradient-text">Your Growth.</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We operate as four specialized engineering divisions, delivering enterprise-level architecture, business automation, and intelligent software to growing companies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {serviceDivisions.map((division, index) => {
            const IconComponent = divisionIconMap[division.id] || Layers;

            return (
              <motion.article
                key={division.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col h-full"
              >
                <Card
                  variant="outlined"
                  padding="lg"
                  className="h-full flex flex-col justify-between bg-white dark:bg-neutral-900 hover:border-brand-500/50 hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Division Number & Icon */}
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <IconComponent className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <span className="text-2xl font-black font-mono text-neutral-300 dark:text-neutral-700 group-hover:text-brand-500/40 transition-colors">
                        {division.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {division.title}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {division.description}
                    </p>

                    {/* Services Included */}
                    <ul className="space-y-2 pt-4 border-t border-neutral-100 dark:border-neutral-800" role="list">
                      {division.services.slice(0, 4).map((service) => (
                        <li key={service.id} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                          <span>{service.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <Link
                      href={`/solutions#${division.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 group-hover:text-brand-700 dark:group-hover:text-brand-300 group-hover:gap-2.5 transition-all"
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-14 text-center"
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
