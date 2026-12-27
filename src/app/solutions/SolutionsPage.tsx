'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { serviceDivisions } from '@/data/services';
import type { ServiceDivision } from '@/types';
import { Button } from '@/components/ui/Button';
import { EngagementModels } from '@/components/sections/EngagementModels';
import {
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Code2,
  Globe,
  Bot,
  Database,
  Target,
  GitBranch,
  MessageCircle,
  LayoutDashboard,
  PlugZap,
  ShoppingCart,
  Gauge,
  Headphones,
  FileText,
  Box,
} from 'lucide-react';

const serviceIcons: Record<string, React.ReactNode> = {
  database: <Database className="h-4 w-4" />,
  target: <Target className="h-4 w-4" />,
  'git-branch': <GitBranch className="h-4 w-4" />,
  'message-circle': <MessageCircle className="h-4 w-4" />,
  'layout-dashboard': <LayoutDashboard className="h-4 w-4" />,
  cube: <Box className="h-4 w-4" />,
  'plug-zap': <PlugZap className="h-4 w-4" />,
  globe: <Globe className="h-4 w-4" />,
  'shopping-cart': <ShoppingCart className="h-4 w-4" />,
  gauge: <Gauge className="h-4 w-4" />,
  headphones: <Headphones className="h-4 w-4" />,
  bot: <Bot className="h-4 w-4" />,
  'file-text': <FileText className="h-4 w-4" />,
};

const divisionIcons: Record<string, React.ReactNode> = {
  'business-automation': <BarChart3 className="h-5 w-5" />,
  'custom-software': <Code2 className="h-5 w-5" />,
  'website-ecommerce': <Globe className="h-5 w-5" />,
  'ai-solutions': <Bot className="h-5 w-5" />,
};

const divisionImages: Record<string, string> = {
  'business-automation': '/images/Dark Mode Leads Pipeline CRM Dashboard.png',
  'custom-software': '/images/Software Developement.png',
  'website-ecommerce': '/images/3D E-Commerce Shopping Experience.png',
  'ai-solutions': '/images/Isometric AI Automation Workflow.png',
};

const divisionHighlights: Record<string, { label: string; value: string }[]> = {
  'business-automation': [
    { label: 'Efficiency Gain', value: '40%+' },
    { label: 'Hours Saved', value: '15h / wk' },
    { label: 'Per-Seat Fee', value: '₹0' },
  ],
  'custom-software': [
    { label: 'Code Ownership', value: '100%' },
    { label: 'Stack', value: 'Next.js + PG' },
    { label: 'Delivery', value: 'Milestone' },
  ],
  'website-ecommerce': [
    { label: 'Target LCP', value: '< 1.2s' },
    { label: 'Avg. Lift', value: '+23% CR' },
    { label: 'Accessibility', value: 'WCAG AA' },
  ],
  'ai-solutions': [
    { label: 'Deflection', value: '60–80%' },
    { label: 'Response Time', value: '< 2 sec' },
    { label: 'Accuracy', value: '94%+' },
  ],
};

function DivisionBand({ division, index }: { division: ServiceDivision; index: number }) {
  const isReversed = index % 2 === 1;
  const imageSrc = divisionImages[division.id];
  const stats = divisionHighlights[division.id] || [];
  const icon = divisionIcons[division.id];

  return (
    <section
      id={division.id}
      className={cn(
        'py-20 lg:py-28 border-t border-neutral-200/60 dark:border-neutral-800/80 scroll-mt-24',
        index % 2 === 0
          ? 'bg-white dark:bg-neutral-950'
          : 'bg-[#F8FAFC] dark:bg-neutral-900/40'
      )}
      aria-labelledby={`${division.id}-heading`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className={cn('lg:col-span-6', isReversed && 'lg:order-2')}
          >
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-premium border border-neutral-200/60 dark:border-neutral-800">
              <div className="relative aspect-[16/11] w-full">
                {imageSrc && (
                  <Image
                    src={imageSrc}
                    alt={`${division.title} visual showcase`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
              </div>

              {/* Clean integrated metrics bar inside the image */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <div className="grid grid-cols-3 gap-3 rounded-2xl bg-slate-950/65 backdrop-blur-md border border-white/15 p-3.5 sm:p-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {stat.value}
                      </p>
                      <p className="text-[11px] font-medium text-slate-300 mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className={cn('lg:col-span-6 space-y-6', isReversed && 'lg:order-1')}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm">
                {icon}
              </div>
              <span className="section-eyebrow text-brand-600 dark:text-brand-400">
                Division {division.number}
              </span>
            </div>

            <div className="space-y-3">
              <h2
                id={`${division.id}-heading`}
                className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight leading-tight"
              >
                {division.title}
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {division.description}
              </p>
            </div>

            {/* Scannable 2-col Services Grid */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              {division.services.map((service) => (
                <div
                  key={service.id}
                  className="p-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/70 dark:border-neutral-800 shadow-xs hover:border-brand-400/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                      {serviceIcons[service.icon] || <CheckCircle2 className="h-4 w-4" />}
                    </span>
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                    {service.shortDescription}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild className="gap-2">
                <Link href={`/contact?service=${division.id}`}>
                  Discuss This Division
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/portfolio">View Case Studies</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SolutionsPage() {
  return (
    <>
      {/* Unified Dark Navy Hero */}
      <section
        className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 bg-[#0B1120] text-white overflow-hidden"
        aria-labelledby="solutions-hero-heading"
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
          <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-purple-600/15 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
              Our Solutions
            </span>
            <h1
              id="solutions-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white mb-5"
            >
              Four Specialized Divisions.{' '}
              <span className="text-brand-300">One Partner.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Dedicated architecture across CRM automation, custom SaaS, high-speed commerce, and practical AI — built with 100% source code ownership.
            </p>
          </motion.div>

          {/* Clean 4-Card Visual Jump Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceDivisions.map((division, idx) => (
              <motion.a
                key={division.id}
                href={`#${division.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.06 }}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-brand-400/50 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {divisionImages[division.id] && (
                    <Image
                      src={divisionImages[division.id]}
                      alt={division.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono text-brand-300 tracking-wider">
                      {division.number}
                    </p>
                    <h2 className="text-sm font-bold text-white leading-snug">
                      {division.title}
                    </h2>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Editorial Split Sections */}
      {serviceDivisions.map((division, index) => (
        <DivisionBand key={division.id} division={division} index={index} />
      ))}

      {/* Engagement & Investment Tracks */}
      <EngagementModels />

      {/* Closing CTA */}
      <section className="relative py-20 lg:py-28 bg-[#0B1120] text-white overflow-hidden" aria-labelledby="solutions-cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/15 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/25 text-brand-300 mb-5">
            Ready to Begin?
          </span>
          <h2 id="solutions-cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5">
            Need a Custom Multi-Division Build?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
            Most client engagements combine CRM automation, web platforms, and AI agents. Share your goals and we&apos;ll architect a clear milestone roadmap.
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
              <Link href="/portfolio">View Case Studies</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
