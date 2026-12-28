'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { liveProducts, upcomingProducts } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CheckCircle2, Clock, ExternalLink } from 'lucide-react';

export function ProductsPage() {
  return (
    <>
      {/* Unified Dark Navy Hero */}
      <section
        className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 bg-[#0B1120] text-white overflow-hidden"
        aria-labelledby="products-hero-heading"
      >
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
              Our Products
            </span>
            <h1
              id="products-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white mb-5"
            >
              Software We Built for{' '}
              <span className="text-brand-300">Real Operations</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Alongside client work, we ship and maintain our own products — CRM, GST ERP, and wellness tools refined through day-to-day production use.
            </p>
          </motion.div>

          {/* Quick Jump Strip */}
          <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {liveProducts.map((product) => (
              <a
                key={product.id}
                href={`#${product.id}`}
                className="group rounded-2xl bg-white/[0.04] border border-white/10 hover:border-brand-400/50 px-5 py-4 flex items-center justify-between gap-3 transition-all"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                  <h2 className="text-sm font-bold text-white truncate mt-0.5">{product.name}</h2>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Live Products — Alternating Editorial Bands */}
      {liveProducts.map((product, index) => {
        const isReversed = index % 2 === 1;
        return (
          <section
            key={product.id}
            id={product.id}
            className={cn(
              'py-20 lg:py-28 border-t border-neutral-200/60 dark:border-neutral-800/80 scroll-mt-24',
              index % 2 === 0
                ? 'bg-white dark:bg-neutral-950'
                : 'bg-[#F8FAFC] dark:bg-neutral-900/40'
            )}
            aria-labelledby={`${product.id}-heading`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Visual */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.55 }}
                  className={cn('lg:col-span-6', isReversed && 'lg:order-2')}
                >
                  <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-premium border border-neutral-200/60 dark:border-neutral-800">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      {product.heroImage && (
                        <Image
                          src={product.heroImage}
                          alt={`${product.name} preview`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          priority={index === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                        {product.category}
                      </span>
                      {product.websiteUrl.startsWith('http') && (
                        <a
                          href={product.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-white hover:bg-brand-600 transition-colors"
                          aria-label={`Open ${product.name}`}
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Copy & Features */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className={cn('lg:col-span-6 space-y-6', isReversed && 'lg:order-1')}
                >
                  <div className="flex items-center gap-3">
                    {product.logo && (
                      <div className="w-11 h-11 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center overflow-hidden shadow-xs">
                        <Image
                          src={product.logo}
                          alt=""
                          width={32}
                          height={32}
                          className="h-7 w-7 object-contain"
                        />
                      </div>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Live in Production
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h2
                      id={`${product.id}-heading`}
                      className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight"
                    >
                      {product.name}
                    </h2>
                    <p className="text-base sm:text-lg font-medium text-brand-600 dark:text-brand-400">
                      {product.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {product.longDescription || product.description}
                    </p>
                  </div>

                  {/* Scannable top 6 features */}
                  <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                    {product.features.slice(0, 6).map((feature, fi) => (
                      <div
                        key={fi}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800/80 text-xs font-medium text-neutral-600 dark:text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {product.websiteUrl.startsWith('http') ? (
                      <Button size="lg" asChild className="gap-2">
                        <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                          Open Live Product
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    ) : (
                      <Button size="lg" asChild className="gap-2">
                        <Link href={product.websiteUrl}>
                          Request Demo
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    )}
                    <Button variant="outline" size="lg" asChild>
                      <Link href="/contact?service=custom-software">Build Something Similar</Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* In Development / Upcoming */}
      <section
        id="upcoming"
        className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-neutral-900/40 border-t border-neutral-200/60 dark:border-neutral-800"
        aria-labelledby="upcoming-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-eyebrow inline-block text-brand-600 dark:text-brand-400 mb-3">
              Roadmap
            </span>
            <h2
              id="upcoming-heading"
              className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight mb-3"
            >
              Currently in Development
            </h2>
            <p className="text-base text-neutral-600 dark:text-neutral-400">
              Early-stage products we are testing internally. Reach out if you want early access.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {upcomingProducts.map((product) => (
              <article
                key={product.id}
                className="p-8 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/60 dark:border-neutral-800 shadow-premium flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {product.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      In Development
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium text-brand-600 dark:text-brand-400 mt-1">
                      {product.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {product.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-medium text-neutral-600 dark:text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Button variant="outline" asChild className="w-full justify-between">
                  <Link href="/contact?service=custom-software">
                    <span>Request Early Access</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Navy Closing CTA */}
      <section className="relative py-20 lg:py-28 bg-[#0B1120] text-white overflow-hidden" aria-labelledby="build-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/15 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
            Custom Product Engineering
          </span>
          <h2 id="build-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5">
            Want to Build Your Own Product?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
            We help founders ship multi-tenant SaaS products, billing engines, and internal tools — with full source ownership from day one.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="gap-2 min-w-[210px]">
              <Link href="/contact?service=saas-development">
                Discuss Your Idea
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="min-w-[210px] border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/solutions#custom-software">Explore SaaS Architecture</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
