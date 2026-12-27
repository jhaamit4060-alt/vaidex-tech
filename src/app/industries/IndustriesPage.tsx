'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { industries } from '@/data/industries';
import { projects } from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Code2,
  Zap,
  Award,
} from 'lucide-react';

const industryIcons: Record<string, string> = {
  healthcare: 'heart-pulse',
  hospitality: 'building2',
  education: 'graduation-cap',
  'retail-ecommerce': 'store',
  'real-estate': 'home',
  'professional-services': 'briefcase',
};

const industryImages: Record<string, string> = {
  healthcare: '/images/DENTAL CLINIC.png',
  hospitality: '/images/kgb hotels.png',
  education: '/images/industry-education.jpg',
  'retail-ecommerce': '/images/ambica-silver-house.png',
  'real-estate': '/images/industry-real-estate.jpg',
  'professional-services': '/images/industry-consulting.jpg',
};

const industryProofMap: Record<string, { projectId: string; metric: string; headline: string }> = {
  healthcare: {
    projectId: 'dental-healthcare',
    metric: 'Direct Booking Funnel',
    headline: 'Modern patient acquisition & local SEO engineered for clinics.',
  },
  hospitality: {
    projectId: 'sri-ganesh-residency',
    metric: '0% OTA Commission',
    headline: 'Direct room booking engines & guest experiences that own every reservation.',
  },
  education: {
    projectId: 'education-arena',
    metric: 'Unified LMS & Billing',
    headline: 'End-to-end admissions, courses, quizzes, and subscription automation.',
  },
  'retail-ecommerce': {
    projectId: 'ambica-silver-house',
    metric: 'B2C + B2B Unified',
    headline: 'High-speed storefronts with wholesale quotations & WhatsApp order alerts.',
  },
  'real-estate': {
    projectId: 'leadify-crm',
    metric: '₹0 Per-Seat Fee',
    headline: 'Custom Kanban lead pipelines, follow-up automation & agent dashboards.',
  },
  'professional-services': {
    projectId: 'kyra-enterprises',
    metric: 'GST & Audit-Ready ERP',
    headline: 'Precision billing, client ledgers, RBAC & automated reporting workflows.',
  },
};

const industryPairs: Record<string, { before: string; after: string }[]> = {
  healthcare: [
    { before: 'Missed phone calls & manual scheduling', after: '24/7 online booking with WhatsApp reminders' },
    { before: 'Scattered patient records & follow-ups', after: 'Centralized patient portal & automated recall' },
    { before: 'Outdated site losing local patients', after: 'Trust-first, SEO-optimized clinic presence' },
  ],
  hospitality: [
    { before: '15–25% lost to OTA commissions', after: 'Direct booking engine with instant confirmation' },
    { before: 'Slow mobile room galleries', after: 'Sub-1.5s mobile-first room & dining showcase' },
    { before: 'Manual enquiry & banquet tracking', after: 'Automated WhatsApp & CRM enquiry routing' },
  ],
  education: [
    { before: 'Excel sheets for batches & fees', after: 'Automated SIS, batch schedules & fee ledgers' },
    { before: 'Fragmented content across WhatsApp', after: 'Dedicated LMS with videos, quizzes & progress' },
    { before: 'Slow parent & student communication', after: 'Role-based portals with instant alerts' },
  ],
  'retail-ecommerce': [
    { before: 'Slow WordPress/theme checkouts', after: 'Headless Next.js storefront with Razorpay' },
    { before: 'Separate B2B & retail spreadsheets', after: 'Unified retail cart + wholesale quote workflow' },
    { before: 'Manual order & stock updates', after: 'Live inventory sync & WhatsApp order tracking' },
  ],
  'real-estate': [
    { before: 'Leads leaking across portals & chats', after: 'Unified lead capture & auto-routing CRM' },
    { before: 'Expensive per-seat CRM fees', after: 'Unlimited staff accounts you own 100%' },
    { before: 'No visibility into agent follow-ups', after: 'Live Kanban pipelines & conversion analytics' },
  ],
  'professional-services': [
    { before: 'Manual invoicing & reconciliation', after: 'Automated GST billing & payment ledgers' },
    { before: 'Scattered client docs & approvals', after: 'Secure client portals with RBAC & audit trails' },
    { before: 'Time-consuming status reporting', after: 'Real-time KPI, P&L & utilization dashboards' },
  ],
};

const industryAccents: Record<string, { badge: string; iconBg: string; dot: string }> = {
  healthcare: {
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    iconBg: 'bg-gradient-to-br from-rose-500 to-rose-600',
    dot: 'text-rose-500',
  },
  hospitality: {
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
    iconBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
    dot: 'text-amber-500',
  },
  education: {
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    dot: 'text-blue-500',
  },
  'retail-ecommerce': {
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    dot: 'text-emerald-500',
  },
  'real-estate': {
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-600',
    dot: 'text-indigo-500',
  },
  'professional-services': {
    badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    iconBg: 'bg-gradient-to-br from-purple-500 to-brand-600',
    dot: 'text-purple-500',
  },
};

const heroMetrics = [
  { value: '6', label: 'Core Sectors' },
  { value: '13+', label: 'Live Systems' },
  { value: '100%', label: 'IP Ownership' },
  { value: '90-Day', label: 'Post-Launch Warranty' },
];

const crossSectorStandards = [
  { icon: Code2, title: 'Custom-Built Architecture', desc: 'Zero bloated templates — tailored strictly to your sector workflows.' },
  { icon: ShieldCheck, title: 'Security & Compliance Ready', desc: 'RBAC, encrypted payloads, and audit-ready logs built from day one.' },
  { icon: Zap, title: 'Sub-1.5s Speed & SEO', desc: 'Mobile-first Next.js engineering designed to rank and convert.' },
  { icon: Award, title: 'Full Source Ownership', desc: 'Your code, your cloud, zero recurring per-seat SaaS tax.' },
];

export function IndustriesPage() {
  const [activeSlug, setActiveSlug] = useState<string>('all');

  const visibleIndustries =
    activeSlug === 'all'
      ? industries
      : industries.filter((ind) => ind.slug === activeSlug);

  return (
    <>
      {/* ── Full-Width Dark Navy Hero ── */}
      <section
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-[#0B1120] text-white overflow-hidden"
        aria-labelledby="industries-hero-heading"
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
          <div className="absolute -top-32 right-1/4 w-[520px] h-[520px] rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
              Industries We Serve
            </span>
            <h1
              id="industries-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white mb-5"
            >
              Software Built for How{' '}
              <span className="text-brand-300">Your Sector Works</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Every industry has unique bottlenecks. Explore real deployments, measurable outcomes, and sector-specific systems engineered by VaidexTech.
            </p>
          </motion.div>

          {/* Compact Proof Strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {heroMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 text-center backdrop-blur-sm"
              >
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{m.value}</p>
                <p className="text-xs font-medium text-slate-400 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sticky Interactive Sector Filter Bar ── */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-200/80 dark:border-neutral-800 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3.5 overflow-x-auto scrollbar-hide">
            <button
              type="button"
              onClick={() => setActiveSlug('all')}
              className={cn(
                'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all',
                activeSlug === 'all'
                  ? 'bg-[#0B1120] dark:bg-brand-600 text-white shadow-sm'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/80 dark:hover:bg-neutral-800'
              )}
            >
              All Sectors ({industries.length})
            </button>
            {industries.map((industry) => {
              const isSelected = activeSlug === industry.slug;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveSlug(industry.slug)}
                  className={cn(
                    'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all',
                    isSelected
                      ? 'bg-[#0B1120] dark:bg-brand-600 text-white shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/80 dark:hover:bg-neutral-800'
                  )}
                >
                  <Icon name={industryIcons[industry.slug]} className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{industry.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Editorial Sector Showcases ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
        >
          {visibleIndustries.map((industry, index) => {
            const isReversed = activeSlug === 'all' && index % 2 === 1;
            const imageSrc = industryImages[industry.slug];
            const accent = industryAccents[industry.slug] || industryAccents['real-estate'];
            const proof = industryProofMap[industry.slug];
            const proofProject = proof ? projects.find((p) => p.id === proof.projectId) : undefined;
            const pairs = industryPairs[industry.slug] || [];
            const sectorNumber = industries.findIndex((i) => i.id === industry.id) + 1;

            return (
              <section
                key={industry.id}
                id={industry.slug}
                className={cn(
                  'py-16 lg:py-24 border-b border-neutral-200/60 dark:border-neutral-800/80 scroll-mt-32',
                  index % 2 === 0
                    ? 'bg-white dark:bg-neutral-950'
                    : 'bg-[#F8FAFC] dark:bg-neutral-900/40'
                )}
                aria-labelledby={`${industry.slug}-heading`}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Visual Column */}
                    <div className={cn('lg:col-span-6 space-y-5', isReversed && 'lg:order-2')}>
                      <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-premium border border-neutral-200/60 dark:border-neutral-800">
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          {imageSrc && (
                            <Image
                              src={imageSrc}
                              alt={`${industry.name} visual showcase`}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                        </div>

                        {proof && (
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 px-4 py-3">
                            <span className="text-xs sm:text-sm font-semibold text-white">
                              {proof.metric}
                            </span>
                            <span className="text-[11px] font-mono text-emerald-300 uppercase tracking-wider">
                              Verified Outcome
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Real Deployed Proof Mini-Card */}
                      {proofProject && (
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/70 dark:border-neutral-800 shadow-xs hover:shadow-premium transition-shadow">
                          <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                            {proofProject.thumbnail && (
                              <Image
                                src={proofProject.thumbnail}
                                alt={proofProject.title}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                              Live Proof in {industry.name}
                            </p>
                            <h3 className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                              {proofProject.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Link
                              href={`/portfolio/${proofProject.id}`}
                              className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-brand-600 hover:text-white transition-colors"
                            >
                              Case Study
                            </Link>
                            {proofProject.liveUrl && (
                              <a
                                href={proofProject.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                aria-label={`Open live ${proofProject.title}`}
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content Column */}
                    <div className={cn('lg:col-span-6 space-y-6', isReversed && 'lg:order-1')}>
                      <div className="flex items-center gap-3">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm', accent.iconBg)}>
                          <Icon name={industryIcons[industry.slug]} className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className={cn('section-eyebrow px-3 py-1 rounded-full', accent.badge)}>
                          Sector 0{sectorNumber}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <h2
                          id={`${industry.slug}-heading`}
                          className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight leading-tight"
                        >
                          {industry.name}
                        </h2>
                        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          {proof?.headline || industry.description}
                        </p>
                      </div>

                      {/* Clean Before → After Matrix */}
                      <div className="rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xs">
                        <div className="grid grid-cols-2 px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200/80 dark:border-neutral-800 text-[11px] font-bold uppercase tracking-wider">
                          <span className="text-neutral-500 dark:text-neutral-400">Common Bottleneck</span>
                          <span className="text-brand-600 dark:text-brand-400">With VaidexTech</span>
                        </div>
                        <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                          {pairs.map((pair, pi) => (
                            <div key={pi} className="grid grid-cols-2 gap-3 px-4 py-3.5 text-xs sm:text-sm items-start">
                              <div className="flex items-start gap-2 text-neutral-500 dark:text-neutral-400 leading-snug">
                                <XCircle className="h-4 w-4 text-rose-400/80 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{pair.before}</span>
                              </div>
                              <div className="flex items-start gap-2 text-neutral-900 dark:text-white font-medium leading-snug">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{pair.after}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Button size="lg" asChild className="gap-2">
                          <Link href={industry.ctaHref}>
                            {industry.ctaText}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button variant="outline" size="lg" asChild>
                          <Link href="/solutions">Explore Architecture</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* ── Cross-Sector Engineering Standards Band ── */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] dark:bg-neutral-900/30 border-b border-neutral-200/60 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-3">
              Standard Across Every Sector
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">
              Why Leaders Switch to Custom Software
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {crossSectorStandards.map((item) => {
              const StandardIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/60 dark:border-neutral-800 shadow-premium"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                    <StandardIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Dark Navy Closing CTA ── */}
      <section className="relative py-20 lg:py-28 bg-[#0B1120] text-white overflow-hidden" aria-labelledby="industry-cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/15 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
            Custom Sector Builds
          </span>
          <h2 id="industry-cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5">
            Don&apos;t See Your Industry?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
            Great engineering principles apply everywhere. Share your operational bottlenecks and we&apos;ll map out a custom roadmap within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="gap-2 min-w-[210px]">
              <Link href="/contact">
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="min-w-[210px] border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/portfolio">Browse All Case Studies</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
