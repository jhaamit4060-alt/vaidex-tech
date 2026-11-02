'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { serviceDivisions } from '@/data/services';
import type { Service, ServiceDivision } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, CheckCircle, ChevronDown, ChevronUp, BarChart3, Code, Globe, Zap, Shield, Users, Award, TrendingUp, Cpu, Database, Target, GitBranch, MessageCircle, LayoutDashboard, PlugZap, ShoppingCart, Gauge, Headphones, Bot, FileText, Box } from 'lucide-react';

const serviceIcons = {
  database: <Database className="h-6 w-6" />,
  target: <Target className="h-6 w-6" />,
  'git-branch': <GitBranch className="h-6 w-6" />,
  'message-circle': <MessageCircle className="h-6 w-6" />,
  'layout-dashboard': <LayoutDashboard className="h-6 w-6" />,
  cube: <Box className="h-6 w-6" />,
  'plug-zap': <PlugZap className="h-6 w-6" />,
  globe: <Globe className="h-6 w-6" />,
  'shopping-cart': <ShoppingCart className="h-6 w-6" />,
  gauge: <Gauge className="h-6 w-6" />,
  headphones: <Headphones className="h-6 w-6" />,
  bot: <Bot className="h-6 w-6" />,
  'file-text': <FileText className="h-6 w-6" />,
};

const divisionIcons = {
  'business-automation': <BarChart3 className="h-7 w-7" />,
  'custom-software': <Code className="h-7 w-7" />,
  'website-ecommerce': <Globe className="h-7 w-7" />,
  'ai-solutions': <Zap className="h-7 w-7" />,
};

const divisionColors = {
  'business-automation': 'from-indigo-500 to-indigo-600',
  'custom-software': 'from-blue-600 to-blue-700',
  'website-ecommerce': 'from-sky-600 to-sky-700',
  'ai-solutions': 'from-purple-600 to-purple-700',
};

const lightColors = {
  'business-automation': 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400',
  'custom-software': 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400',
  'website-ecommerce': 'bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400',
  'ai-solutions': 'bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400',
};

function ServiceIcon({ icon, gradient }: { icon: keyof typeof serviceIcons; gradient: string }) {
  return (
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white relative overflow-hidden" style={{ background: gradient }}>
      <div className="absolute inset-0 bg-white/10" />
      <div className="relative z-10">
        {serviceIcons[icon]}
      </div>
    </div>
  );
}

function DivisionHeader({ division, index }: { division: ServiceDivision; index: number }) {
  const icon = divisionIcons[division.id as keyof typeof divisionIcons];
  const gradient = division.visualIdentity.gradient;
  const primaryColor = division.visualIdentity.primaryColor;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <Link href={`#${division.id}`} className="group">
        <Card variant="interactive" padding="lg" className="h-full relative overflow-hidden group">
          {/* Background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-500/5 group-hover:from-brand-500/10 transition-all duration-500" aria-hidden="true" />
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 dark:bg-brand-900/10 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

          <div className="relative z-10 space-y-6">
            {/* Division number and category */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-neutral-300 dark:text-neutral-700 font-mono opacity-20 group-hover:opacity-40 transition-opacity">{division.number}</span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: primaryColor }} />
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Division</span>
            </div>

            {/* Icon */}
            <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ background: gradient }}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <div className="relative">{icon}</div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {division.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {division.description}
              </p>
            </div>

            {/* Services list */}
            <ul className="space-y-2.5 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {division.services.slice(0, 4).map((service, si) => (
                <li key={service.id} className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                  <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: primaryColor }} aria-hidden="true" />
                  {service.title}
                </li>
              ))}
              {division.services.length > 4 && (
                <li className="flex items-center gap-2 text-sm font-medium" style={{ color: primaryColor }}>
                  +{division.services.length - 4} more services
                </li>
              )}
            </ul>

            {/* CTA */}
            <div className="pt-4 flex items-center gap-2 font-medium group-hover:gap-3 transition-all duration-200" style={{ color: primaryColor }}>
              <span>Explore Division</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

function ServiceDetail({ service, division, index }: { service: Service; division: ServiceDivision; index: number }) {
  const primaryColor = service.visualIdentity.primaryColor;
  const gradient = service.visualIdentity.gradient;
  const Icon = serviceIcons[service.icon as keyof typeof serviceIcons];

  return (
    <motion.article
      key={service.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-6 lg:p-8 border border-neutral-200 dark:border-neutral-800 relative overflow-hidden group">
        {/* Subtle gradient top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ background: gradient }} />
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-transparent to-brand-500/5 rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

        <div className="relative flex items-start gap-5">
          <div className="flex-shrink-0">
            <ServiceIcon icon={service.icon as keyof typeof serviceIcons} gradient={gradient} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{service.title}</h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-5">{service.fullDescription}</p>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-2.5 flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5" style={{ color: primaryColor }} aria-hidden="true" />
                  Key Benefits
                </h4>
                <ul className="space-y-2" role="list">
                  {service.benefits.map((benefit, bi) => (
                    <li key={bi} className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: primaryColor }} />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-2.5 flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" style={{ color: primaryColor }} aria-hidden="true" />
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 rounded-lg text-xs font-medium" style={{ background: `${primaryColor}15`, color: primaryColor }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
              <Button variant="outline" size="sm" asChild style={{ borderColor: primaryColor, color: primaryColor }}>
                <a href={service.ctaHref}>{service.ctaText}</a>
              </Button>
              <a href={service.ctaHref} className="text-sm font-medium transition-colors hover:underline" style={{ color: primaryColor }}>
                Learn more <ArrowRight className="h-4 w-4 inline-block ml-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function DivisionSection({ division, index }: { division: ServiceDivision; index: number }) {
  const primaryColor = division.visualIdentity.primaryColor;
  const gradient = division.visualIdentity.gradient;

  return (
    <motion.section
      key={division.id}
      id={division.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      className="py-20 lg:py-28 bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800"
      aria-labelledby={`${division.id}-heading`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              {/* Division badge */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: `${primaryColor}10`, borderColor: `${primaryColor}20` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                  {divisionIcons[division.id as keyof typeof divisionIcons]}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Division {division.number}</p>
                  <h2 id={`${division.id}-heading`} className="text-xl font-bold text-neutral-900 dark:text-white mt-0.5">
                    {division.title}
                  </h2>
                </div>
              </div>

              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {division.description}
              </p>

              {/* Services navigation */}
              <nav className="space-y-2" aria-label={`${division.title} services`}>
                {division.services.map((service, si) => (
                  <Link
                    key={service.id}
                    href={`#${service.id}`}
                    className="group inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-950/30 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-200 border border-neutral-200 dark:border-neutral-800"
                  >
                    <span className="w-2 h-2 rounded-full transition-transform group-hover:translate-x-1" style={{ background: primaryColor }} />
                    <span className="font-medium text-sm">{service.title}</span>
                  </Link>
                ))}
              </nav>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <div className="text-center p-3 rounded-xl" style={{ background: `${primaryColor}10` }}>
                  <p className="text-2xl font-bold" style={{ color: primaryColor }}>{division.services.length}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Services</p>
                </div>
                <div className="text-center p-3 rounded-xl" style={{ background: `${primaryColor}10` }}>
                  <p className="text-2xl font-bold" style={{ color: primaryColor }}>{division.services.reduce((acc, s) => acc + s.benefits.length, 0)}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Total Benefits</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service details */}
          <div className="lg:col-span-2 space-y-8">
            {division.services.map((service, serviceIndex) => (
              <ServiceDetail
                key={service.id}
                service={service}
                division={division}
                index={serviceIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function SolutionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="solutions-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center max-w-4xl mx-auto mb-16 lg:mb-20"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Our Solutions
            </span>
            <h1 id="solutions-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
              Four Specialized Divisions.<br />
              <span className="gradient-text">One Partner.</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
              We don&apos;t do generic. Each division is a deep specialization with dedicated architects, proven frameworks, and domain expertise. Choose the one that matches your challenge &mdash; or combine them for complete digital transformation.
            </p>
          </motion.div>

          {/* Division overview cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {serviceDivisions.map((division, index) => (
              <DivisionHeader key={division.id} division={division} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Division detail sections */}
      {serviceDivisions.map((division, index) => (
        <DivisionSection key={division.id} division={division} index={index} />
      ))}

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-950 relative overflow-hidden" aria-labelledby="cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-500/10 via-transparent to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              <Zap className="h-4 w-4" aria-hidden="true" />
              Ready to Start?
            </div>
            <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Need Something Custom?
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
              Most projects span multiple divisions. Let&apos;s discuss your full requirements and design a tailored solution.
            </p>
            <Button size="lg" asChild className="gap-2">
              <Link href="/contact">
                Start a Conversation
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}