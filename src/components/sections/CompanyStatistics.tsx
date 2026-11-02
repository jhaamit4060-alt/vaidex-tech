'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { companyStatistics, StatisticItem } from '@/data/statistics';

function CounterItem({ stat, index }: { stat: StatisticItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isInView) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCount(stat.value);
      return;
    }

    const duration = 1800; // 1.8 seconds
    const startTime = performance.now();
    const target = stat.value;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutCubic easing
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(easeProgress * target);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    const animId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animId);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow group"
    >
      <div className="flex items-baseline gap-1 mb-2">
        {stat.prefix && (
          <span className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
            {stat.prefix}
          </span>
        )}
        <span className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-600 dark:text-brand-400 tracking-tight font-mono">
          {mounted ? count : stat.value}
        </span>
        {stat.suffix && (
          <span className="text-3xl sm:text-4xl font-bold text-brand-500 dark:text-brand-400">
            {stat.suffix}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
        {stat.label}
      </h3>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">
        {stat.description}
      </p>
      {stat.clarification && (
        <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-500">
          {stat.clarification}
        </div>
      )}
    </motion.div>
  );
}

export function CompanyStatistics() {
  return (
    <section
      className="py-20 lg:py-28 bg-neutral-50/60 dark:bg-neutral-950 border-y border-neutral-200/80 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="statistics-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-18"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Proven Track Record
          </span>
          <h2
            id="statistics-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight"
          >
            Delivering Real Results Through <span className="gradient-text">Verified Impact</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Our numbers reflect genuine client collaborations, proprietary software products, and rigorous engineering leadership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyStatistics.map((stat, index) => (
            <CounterItem key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
