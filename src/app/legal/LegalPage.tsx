'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, FileText, Shield, Clock, ChevronRight } from 'lucide-react';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  sections: Array<{
    heading: string;
    content: string;
  }>;
}

export function LegalPage({ title, lastUpdated, sections }: LegalPageProps) {
  return (
    <>
      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800" aria-labelledby="legal-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Legal
            </span>
            <h1 id="legal-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
              {title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-neutral-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Last updated: {lastUpdated}
              </span>
              <span className="flex items-center gap-1.5">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Version 1.0
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-neutral-950" aria-label={`${title} content`}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[260px_1fr] gap-12 lg:gap-16">
            {/* Table of Contents - Sticky Sidebar */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="lg:sticky lg:top-28 lg:self-start lg:z-20 hidden"
              aria-label="Table of contents"
            >
              <Card variant="outlined" padding="lg" className="bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-neutral-200 dark:border-neutral-800 sticky top-28 z-20">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  Table of Contents
                </h3>
                <ul className="space-y-1.5" role="list">
                  {sections.map((section, index) => (
                    <li key={index}>
                      <a
                        href={`#section-${index}`}
                        className="block px-3 py-2 rounded-lg text-sm text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-all duration-200 relative pl-8 before:content-[''] before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:opacity-0 before:transition-opacity hover:before:opacity-100"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.nav>

            {/* Mobile TOC - collapsible */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="lg:hidden mb-8"
            >
              <details className="group">
                <summary className="flex items-center justify-between px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 cursor-pointer list-none">
                  <span className="font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                    <FileText className="h-5 w-5 text-brand-500" aria-hidden="true" />
                    Table of Contents
                  </span>
                  <ChevronRight className="h-5 w-5 text-neutral-500 transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="mt-3 space-y-1.5 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 animate-in">
                  <ul className="space-y-1" role="list">
                    {sections.map((section, index) => (
                      <li key={index}>
                        <a
                          href={`#section-${index}`}
                          className="block px-3 py-2 rounded-lg text-sm text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-colors"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </motion.div>

            {/* Content */}
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              {sections.map((section, index) => (
                <motion.article
                  key={index}
                  id={`section-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.03 }}
                  className="mb-12 lg:mb-16"
                >
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                    {section.heading}
                  </h2>
                  <div className="whitespace-pre-wrap text-neutral-700 dark:text-neutral-300 leading-relaxed text-base">
                    {section.content}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.3 }}
            className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center"
          >
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Have questions about these terms?
            </p>
            <Button variant="outline" size="lg" asChild className="gap-2">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}