'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import {
  Lightbulb,
  Sliders,
  Cpu,
  Layers,
  MessageSquareCheck,
  Handshake,
} from 'lucide-react';

const differentiators = [
  {
    number: '01',
    icon: Lightbulb,
    title: 'Business-First Thinking',
    description: 'We understand business problems before designing technology solutions. Every feature is mapped directly to operational efficiency or revenue impact.',
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Tailored Solutions',
    description: 'We build according to your actual operational workflows rather than forcing your business into rigid, generic off-the-shelf software.',
  },
  {
    number: '03',
    icon: Cpu,
    title: 'Modern Technology',
    description: 'We engineer with high-performance frameworks and development practices: Next.js, TypeScript, resilient APIs, and modern database infrastructure.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'Our software solutions are architected for growth from day one, ensuring clean modularity, effortless maintainability, and zero technical debt.',
  },
  {
    number: '05',
    icon: MessageSquareCheck,
    title: 'Transparent Communication',
    description: 'We prioritize unambiguous requirements, sprint-by-sprint progress updates, and reliable delivery expectations with zero hidden jargon.',
  },
  {
    number: '06',
    icon: Handshake,
    title: 'Long-Term Partnership',
    description: 'We don\'t disappear after launch. We focus on continuous iteration, system maintenance, and evolving technology alongside your business.',
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="py-20 lg:py-32 bg-neutral-50/60 dark:bg-neutral-950/80 border-t border-neutral-200/80 dark:border-neutral-800"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Key Differentiators
          </span>
          <h2
            id="why-choose-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Why Businesses Choose to <span className="gradient-text">Work With Us</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We bridge deep software engineering capabilities with authentic commercial understanding to build digital tools that endure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {differentiators.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card variant="outlined" padding="lg" className="h-full relative overflow-hidden group hover:border-brand-500/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center text-brand-600 dark:text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-neutral-300 dark:text-neutral-700 group-hover:text-brand-500/50 transition-colors">
                    {item.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
