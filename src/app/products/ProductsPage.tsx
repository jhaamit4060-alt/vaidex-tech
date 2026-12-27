'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { liveProducts, upcomingProducts } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, CheckCircle, Clock, ExternalLink, Users, BarChart3 } from 'lucide-react';

export function ProductsPage() {
  return (
    <>
      <section className="relative py-24 lg:py-36 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="products-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Our Products
            </span>
            <h1 id="products-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
              Products We&apos;ve Built & <br />
              <span className="gradient-text">Are Building</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
              We don&apos;t just build for clients — we build our own products to solve problems we see in the market. Each product is born from real client needs, refined through production use, and designed to stand on its own.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="live-products" className="py-20 lg:py-28 bg-white dark:bg-neutral-950" aria-labelledby="live-products-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mb-16 lg:mb-20"
          >
            <h2 id="live-products-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4">
              Live Products
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Production-ready products solving real business problems today.
            </p>
          </motion.div>

          <div className="space-y-20 lg:space-y-24">
            {liveProducts.map((product, index) => (
              <motion.article
                key={product.id}
                id={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1 }}
                className="scroll-mt-28"
              >
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  <div className={index % 2 === 1 ? 'order-2' : ''}>
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        {product.logo && (
                          <div className="w-14 h-14 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                            <Image
                              src={product.logo}
                              alt=""
                              width={40}
                              height={40}
                              className="h-8 w-8"
                            />
                          </div>
                        )}
                        <div>
                          <span className="inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" aria-hidden="true" />
                            Live in Production
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
                          {product.name}
                        </h3>
                        <p className="text-xl font-medium" style={{ color: product.accentColor }}>
                          {product.tagline}
                        </p>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">{product.longDescription || product.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {product.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1 rounded-lg text-sm font-medium" style={{ background: `${product.accentColor}15`, color: product.accentColor }}>
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                        <div className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${product.accentColor}15`, color: product.accentColor }}>
                            <Users className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">Target Users</p>
                            <p className="font-medium text-neutral-900 dark:text-white">{product.productType === 'internal' ? 'Internal Product' : 'Client Project'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${product.accentColor}15`, color: product.accentColor }}>
                            <BarChart3 className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">Category</p>
                            <p className="font-medium text-neutral-900 dark:text-white">{product.category}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-4">
                        {product.websiteUrl.startsWith('http') ? (
                          <Button size="lg" asChild className="gap-2" style={{ background: product.accentGradient, borderColor: product.accentColor }}>
                            <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                              Explore Live Product
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          </Button>
                        ) : (
                          <Button size="lg" asChild className="gap-2" style={{ background: product.accentGradient, borderColor: product.accentColor }}>
                            <Link href={product.websiteUrl}>
                              Request Live Demo
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </Button>
                        )}
                        <Button variant="outline" size="lg" asChild className="gap-2" style={{ borderColor: product.accentColor, color: product.accentColor }}>
                          <Link href="/contact?service=custom-software">
                            Build Something Similar
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? 'order-1' : ''}>
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                      {product.heroImage && (
                        <Image
                          src={product.heroImage}
                          alt={`${product.name} dashboard preview`}
                          fill
                          className="object-cover"
                          priority={index === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white">
                          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur text-sm font-medium">
                            {product.category}
                          </span>
                        </div>
                        {product.websiteUrl.startsWith('http') && (
                          <a
                            href={product.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl bg-white/20 backdrop-blur text-white hover:bg-white/30 transition-colors"
                            aria-label={`Visit ${product.name} live site`}
                          >
                            <ExternalLink className="h-5 w-5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 lg:mt-16">
                  <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">Key Features</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {product.features.map((feature, fi) => (
                      <motion.div
                        key={fi}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: fi * 0.05 }}
                        className="flex items-start gap-3 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl"
                      >
                        <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: product.accentColor }} aria-hidden="true" />
                        <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="upcoming" className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="upcoming-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16 lg:mb-20"
          >
            <h2 id="upcoming-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4 justify-center">
              Coming Soon
              <span className="h-1 w-24 bg-purple-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              The next generation of products we&apos;re building. Sign up for early access.
            </p>
          </motion.div>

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
                  <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top right, ${product.accentColor}10, transparent)` }} aria-hidden="true" />
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" style={{ background: `${product.accentColor}10` }} aria-hidden="true" />

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center gap-3">
                      {product.logo && (
                        <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                          <div className="w-7 h-7 rounded-lg" style={{ background: product.accentGradient }} />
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
                      <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {product.name}
                      </h3>
                      <p className="font-medium" style={{ color: product.accentColor }}>
                        {product.tagline}
                      </p>
                      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{product.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {product.technologies.map(tech => (
                        <span key={tech} className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
                      {product.features.map((feature, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                          <span className="w-4 h-4 rounded-full border border-neutral-300 dark:border-neutral-600 flex-shrink-0" style={{ borderColor: product.accentColor }} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4">
                      <Button variant="outline" className="w-full justify-start gap-2" asChild style={{ borderColor: product.accentColor, color: product.accentColor }}>
                        <Link href="/contact?service=custom-software">
                          Request Early Access
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-950" aria-labelledby="build-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 id="build-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Want to Build Your Own Product?
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
              We help founders and companies build, launch, and scale SaaS products. From idea validation to Series A-ready architecture.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href="/contact?service=saas-development">
                  Discuss Your Product Idea
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2">
                <Link href="/solutions#custom-software">View SaaS Development Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}