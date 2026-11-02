'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Code2, Target, Handshake, ShieldCheck, Cpu, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { companyInfo } from '@/data/company';

const highlights = [
  {
    icon: Target,
    title: 'Business-Driven Engineering',
    description: 'We start with your operational objectives and revenue bottlenecks, not technical buzzwords.',
  },
  {
    icon: Code2,
    title: 'Modern Architecture',
    description: 'Next.js App Router, TypeScript strict mode, clean APIs, and scalable database schemas.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnership',
    description: 'We act as an integrated technical extension of your team, supporting you as you scale.',
  },
  {
    icon: ShieldCheck,
    title: 'High Reliability',
    description: 'Battle-tested development practices, comprehensive testing, and secure-by-default architecture.',
  },
];

export function AboutUsPreview() {
  return (
    <section
      className="py-20 lg:py-32 bg-white dark:bg-neutral-950 relative overflow-hidden"
      aria-labelledby="about-preview-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              About Our Company
            </span>
            <h2
              id="about-preview-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight leading-[1.15]"
            >
              Technology Built Around <span className="gradient-text">Your Business</span>.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              <p>
                We build intelligent digital products, business automation systems, and custom software that help businesses operate smarter, serve customers better, and grow faster.
              </p>
              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border-l-4 border-brand-600 dark:border-brand-500 my-6">
                <p className="font-semibold text-neutral-900 dark:text-white italic text-base sm:text-lg">
                  &ldquo;{companyInfo.philosophy}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                  — Core Engineering &amp; Product Principle
                </p>
              </div>
              <p>
                Too many businesses struggle with bloated generic tools or fragile code that breaks when demand spikes. We bridge the gap between business objectives and software engineering excellence to deliver robust, maintainable systems that generate measurable value.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2">
                <Link href="/solutions">
                  Explore Solutions
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Values / Capability Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800 hover:border-brand-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
