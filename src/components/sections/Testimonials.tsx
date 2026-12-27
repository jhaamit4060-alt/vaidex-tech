'use client';

import { motion } from 'framer-motion';
import { testimonials } from '@/data/company';
import { Card } from '@/components/ui/Card';
import { Quote, ArrowRight, Building, Star } from 'lucide-react';
import Link from 'next/link';

export function Testimonials() {
  const verifiedTestimonials = testimonials.filter(t => t.featured);

  return (
    <section
      className="py-20 lg:py-28 bg-[#FBF9F5] dark:bg-neutral-900/50 border-y border-amber-900/5 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 mb-4">
            Client Partnerships
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-5 tracking-tight"
          >
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Direct feedback from business leaders and clinic directors whose daily operations run on our software.
          </p>
        </motion.div>

        {/* Testimonials Grid: 2x2 on tablet/desktop */}
        <div className="grid md:grid-cols-2 gap-7 lg:gap-9">
          {verifiedTestimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card
                variant="elevated"
                padding="lg"
                className="h-full flex flex-col justify-between bg-white dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800 shadow-premium hover:shadow-premium-hover transition-all duration-300 relative group p-8 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                        <Quote className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                    {testimonial.metric && (
                      <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {testimonial.metric}
                      </span>
                    )}
                  </div>
                  <blockquote className="text-base sm:text-lg text-neutral-700 dark:text-neutral-200 leading-relaxed font-normal mb-8">
                    &ldquo;{testimonial.content}&rdquo;
                  </blockquote>
                </div>

                <footer className="flex items-center gap-4 pt-6 border-t border-neutral-200/80 dark:border-neutral-800">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-base text-neutral-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 mt-0.5">
                      <Building className="h-3.5 w-3.5 text-brand-500" />
                      <span>{testimonial.role}, {testimonial.company}</span>
                    </div>
                  </div>
                </footer>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* Link to Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-14 text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
          >
            Explore Detailed Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
