'use client';

import { motion } from 'framer-motion';
import { testimonials } from '@/data/company';
import { Card } from '@/components/ui/Card';
import { Quote, ArrowRight, Building } from 'lucide-react';
import Link from 'next/link';

export function Testimonials() {
  const verifiedTestimonials = testimonials.filter(t => t.featured);

  return (
    <section
      className="py-20 lg:py-32 bg-white dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Client Partnerships
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Direct feedback from verified business leaders and clinic directors whose operations run on our solutions.
          </p>
        </motion.div>

        {/* Testimonials Grid: 2x2 on tablet/desktop */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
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
                variant="outlined"
                padding="lg"
                className="h-full flex flex-col justify-between bg-neutral-50/50 dark:bg-neutral-900/60 hover:border-brand-500/40 hover:shadow-md transition-all duration-300 relative group p-8"
              >
                <div>
                  <Quote className="h-10 w-10 text-brand-500/30 dark:text-brand-400/20 mb-5 group-hover:text-brand-500/50 transition-colors" aria-hidden="true" />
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
