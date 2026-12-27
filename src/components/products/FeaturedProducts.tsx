'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { products, liveProducts, upcomingProducts } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, CheckCircle, Clock } from 'lucide-react';

export function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-neutral-950" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 id="products-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
            Products We&apos;ve Built & <span className="gradient-text">Are Building</span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We don&apos;t just build for clients — we build our own products to solve problems we see in the market.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            id="leadify"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8 flex items-center gap-4">
              Live Products
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h3>

            <div className="grid lg:grid-cols-2 gap-8">
              {liveProducts.map((product, index) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={product.websiteUrl}
                    target={product.websiteUrl.startsWith('http') ? '_blank' : undefined}
                    rel={product.websiteUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group"
                  >
                    <Card variant="interactive" padding="lg" className="h-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

                      <div className="relative z-10 space-y-5">
                        <div className="flex items-center gap-3">
                          {product.logo && (
                            <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                              <Image
                                src={product.logo}
                                alt=""
                                width={32}
                                height={32}
                                className="h-7 w-7"
                              />
                            </div>
                          )}
                          <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" aria-hidden="true" />
                              Live
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-brand-600 dark:text-brand-400 font-medium">{product.tagline}</p>
                          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{product.description}</p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {product.technologies.slice(0, 5).map(tech => (
                            <span key={tech} className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
                          {product.features.slice(0, 6).map((feature, fi) => (
                            <li key={fi} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" aria-hidden="true" />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <div className="pt-4 flex items-center gap-2 text-brand-600 dark:text-brand-400 font-medium group-hover:gap-3 transition-all duration-200">
                          <span>Try Live Demo</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.article>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            id="upcoming"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8 flex items-center gap-4">
              Coming Soon
              <span className="h-1 w-24 bg-purple-600 rounded-full" />
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {upcomingProducts.map((product, index) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="outlined" padding="lg" className="h-full relative overflow-hidden">
                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center gap-3">
                        {product.logo && (
                          <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500" />
                          </div>
                        )}
                        <div>
                          <span className="inline-block px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-medium flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            In Development
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-2xl font-bold text-neutral-900 dark:text-white">
                          {product.name}
                        </h4>
                        <p className="text-purple-600 dark:text-purple-400 font-medium">{product.tagline}</p>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{product.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {product.technologies.slice(0, 5).map(tech => (
                          <span key={tech} className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
                        {product.features.slice(0, 6).map((feature, fi) => (
                          <li key={fi} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                            <span className="w-4 h-4 rounded-full border border-neutral-300 dark:border-neutral-600 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                        <Link href="/products#upcoming">
                          Notify Me
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </Card>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Button variant="outline" size="lg" asChild className="gap-2">
            <Link href="/products">
              View All Products
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}