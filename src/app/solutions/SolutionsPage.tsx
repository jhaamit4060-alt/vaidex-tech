'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { serviceDivisions } from '@/data/services';
import type { Service, ServiceDivision } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle,
  BarChart3,
  Code,
  Globe,
  Zap,
  Database,
  Target,
  GitBranch,
  MessageCircle,
  LayoutDashboard,
  PlugZap,
  ShoppingCart,
  Gauge,
  Headphones,
  Bot,
  FileText,
  Box,
  Cpu,
  Layers,
  Server,
  Smartphone,
  Monitor,
  BrainCircuit,
  Workflow,
  Tablet,
  Shield,
} from 'lucide-react';

const serviceIcons = {
  database: <Database className="h-5 w-5" />,
  target: <Target className="h-5 w-5" />,
  'git-branch': <GitBranch className="h-5 w-5" />,
  'message-circle': <MessageCircle className="h-5 w-5" />,
  'layout-dashboard': <LayoutDashboard className="h-5 w-5" />,
  cube: <Box className="h-5 w-5" />,
  'plug-zap': <PlugZap className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
  'shopping-cart': <ShoppingCart className="h-5 w-5" />,
  gauge: <Gauge className="h-5 w-5" />,
  headphones: <Headphones className="h-5 w-5" />,
  bot: <Bot className="h-5 w-5" />,
  'file-text': <FileText className="h-5 w-5" />,
};

const divisionIcons = {
  'business-automation': <BarChart3 className="h-6 w-6" />,
  'custom-software': <Code className="h-6 w-6" />,
  'website-ecommerce': <Globe className="h-6 w-6" />,
  'ai-solutions': <Zap className="h-6 w-6" />,
};

const divisionIllustrations: Record<string, string> = {
  'business-automation': '/images/Dark Mode Leads Pipeline CRM Dashboard.png',
  'custom-software': '/images/Software Developement.png',
  'website-ecommerce': '/images/3D E-Commerce Shopping Experience.png',
  'ai-solutions': '/images/Isometric AI Automation Workflow.png',
};

const serviceIllustrations: Record<string, string> = {
  'custom-crm': '/images/Dark Mode Leads Pipeline CRM Dashboard.png',
  'lead-management': '/images/Isometric AI Automation Workflow.png',
  'workflow-automation': '/images/Isometric AI Automation Workflow.png',
  'whatsapp-integration': '/images/Isometric AI Automation Workflow.png',
  'web-applications': '/images/Software Developement.png',
  'saas-development': '/images/Software Developement.png',
  'api-development': '/images/Software Developement.png',
  'corporate-websites': '/images/3D E-Commerce Shopping Experience.png',
  'ecommerce-platforms': '/images/3D E-Commerce Shopping Experience.png',
  'performance-optimization': '/images/3D E-Commerce Shopping Experience.png',
  'ai-customer-support': '/images/Isometric AI Automation Workflow.png',
  'ai-agents': '/images/Isometric AI Automation Workflow.png',
  'document-processing': '/images/Isometric AI Automation Workflow.png',
};

const divisionFeatures: Record<string, string[]> = {
  'business-automation': [
    'Visual pipeline management',
    'Automated lead scoring',
    'WhatsApp Business API',
    'Custom workflow builder',
    'Real-time analytics',
    'Role-based access',
  ],
  'custom-software': [
    'Modern tech stack (Next.js, React, TS)',
    'PostgreSQL + Prisma ORM',
    'Multi-tenant architecture',
    'Stripe/Paddle billing',
    'Public API + webhooks',
    'CI/CD ready deployment',
  ],
  'website-ecommerce': [
    'Sub-100ms TTFB performance',
    'Headless commerce (Medusa/Shopify)',
    'Visual CMS editing (Sanity/Contentful)',
    'WCAG 2.1 AA accessibility',
    'Multi-currency & i18n ready',
    'Conversion-optimized checkout',
  ],
  'ai-solutions': [
    'RAG-powered knowledge retrieval',
    'Multi-step agent reasoning',
    'Human-in-the-loop approvals',
    'Vision-language document parsing',
    'Confidence scoring & escalation',
    'Full audit trails & observability',
  ],
};

function ServiceIcon({ icon, gradient }: { icon: keyof typeof serviceIcons; gradient: string }) {
  return (
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white relative overflow-hidden" style={{ background: gradient }}>
      <div className="absolute inset-0 bg-white/10" />
      <div className="relative z-10">{serviceIcons[icon]}</div>
    </div>
  );
}

function DivisionOverviewCard({ division, index }: { division: ServiceDivision; index: number }) {
  const icon = divisionIcons[division.id as keyof typeof divisionIcons];
  const gradient = division.visualIdentity.gradient;
  const primaryColor = division.visualIdentity.primaryColor;
  const illustration = divisionIllustrations[division.id];
  const features = divisionFeatures[division.id] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative"
    >
      <Link href={`#${division.id}`} className="group block">
        <Card variant="elevated" padding="none" className="relative overflow-hidden h-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 transition-all duration-500 hover:border-brand-300/50 dark:hover:border-brand-700/50 hover:shadow-2xl hover:shadow-brand-500/10">
          {/* Illustration */}
          {illustration && (
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
              <Image
                src={illustration}
                alt={`${division.title} - ${division.description.slice(0, 50)}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.6)_0%,transparent_50%,rgba(0,0,0,0.3)_100%)]" />
            </div>
          )}

          {/* Floating accent orb */}
          <div className="absolute top-0 right-0 w-32 h-32 -translate-x-1/2 translate-y-1/2 bg-gradient-to-br from-brand-500/20 to-brand-600/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" aria-hidden="true" />

          {/* Content overlay */}
          <div className="relative z-10 p-6 pb-8 space-y-5">
            {/* Division badge */}
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-bold font-mono text-neutral-300 dark:text-neutral-700 opacity-30">{division.number}</span>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: primaryColor }} />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Division</span>
            </div>

            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white relative overflow-hidden" style={{ background: gradient }}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <div className="relative">{icon}</div>
            </div>

            {/* Title & Description */}
            <div className="space-y-2.5">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug">
                {division.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                {division.description}
              </p>
            </div>

            {/* Key features */}
            <ul className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {features.slice(0, 4).map((feature, fi) => (
                <li key={fi} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" style={{ color: primaryColor }} aria-hidden="true" />
                  <span className="truncate">{feature}</span>
                </li>
              ))}
              {features.length > 4 && (
                <li className="flex items-center gap-2 text-sm font-medium" style={{ color: primaryColor }}>
                  +{features.length - 4} more capabilities
                </li>
              )}
            </ul>

            {/* CTA */}
            <div className="pt-2 flex items-center gap-2 font-medium transition-all duration-200 group-hover:gap-3" style={{ color: primaryColor }}>
              <span>Explore Division</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

function DetailedSectionA({ division }: { division: ServiceDivision }) {
  const primaryColor = division.visualIdentity.primaryColor;
  const gradient = division.visualIdentity.gradient;
  const illustration = divisionIllustrations[division.id];

  return (
    <section
      id={division.id}
      className="relative py-24 lg:py-32 bg-white dark:bg-neutral-950 overflow-hidden"
      aria-labelledby={`${division.id}-heading`}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-brand-500/5 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '60px 60px' }} aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Visual Panel - LEFT on first section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {illustration && (
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl shadow-black/10 dark:shadow-black/30">
                <Image
                  src={illustration}
                  alt={`${division.title} platform interface`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            )}

            {/* Floating metric cards */}
            <div className="absolute -bottom-6 -left-6 lg:-left-8 grid gap-4" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {[
                { label: 'Efficiency Gain', value: '40%+' },
                { label: 'Manual Hours Saved', value: '15h/week' },
                { label: 'Error Reduction', value: '95%' },
                { label: 'ROI Timeline', value: '3-6 months' },
              ].map((metric, mi) => (
                <motion.div
                  key={mi}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + mi * 0.1 }}
                  className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 lg:p-6 shadow-lg shadow-black/5"
                >
                  <p className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white" style={{ color: primaryColor }}>{metric.value}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content Panel - RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8 pr-4 lg:pr-0"
          >
            {/* Division badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl" style={{ background: `${primaryColor}10`, borderColor: `${primaryColor}20` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                {divisionIcons[division.id as keyof typeof divisionIcons]}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Division {division.number}</p>
                <h2 id={`${division.id}-heading`} className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mt-1 leading-snug">
                  {division.title}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
              {division.description}
            </p>

            {/* Capabilities grid */}
            <div className="grid sm:grid-cols-2 gap-4" role="list">
              {divisionFeatures[division.id]?.slice(0, 6).map((feature, fi) => (
                <motion.div
                  key={fi}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + fi * 0.06 }}
                  className="group flex items-start gap-3.5 p-4 lg:p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                    <CheckCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-medium text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors text-sm lg:text-base">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Services list */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {division.services.map((service, si) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + si * 0.05 }}
                  className="group flex items-center gap-4 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-all duration-300 cursor-pointer"
                >
                  <ServiceIcon icon={service.icon as keyof typeof serviceIcons} gradient={service.visualIdentity.gradient} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors text-sm lg:text-base">
                      {service.title}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">{service.shortDescription}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-neutral-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4 flex items-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href={`/contact?service=${division.id}`}>
                  Discuss {division.title}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2">
                <Link href={`#${division.services[0].id}`}>View Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DetailedSectionB({ division }: { division: ServiceDivision }) {
  const primaryColor = division.visualIdentity.primaryColor;
  const gradient = division.visualIdentity.gradient;
  const illustration = divisionIllustrations[division.id];

  return (
    <section
      id={division.id}
      className="relative py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-950 overflow-hidden"
      aria-labelledby={`${division.id}-heading`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-500/5 via-transparent to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Content Panel - LEFT (alternating) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8 pr-4 lg:pr-0"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl" style={{ background: `${primaryColor}10`, borderColor: `${primaryColor}20` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                {divisionIcons[division.id as keyof typeof divisionIcons]}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Division {division.number}</p>
                <h2 id={`${division.id}-heading`} className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mt-1 leading-snug">
                  {division.title}
                </h2>
              </div>
            </div>

            <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
              {division.description}
            </p>

            {/* Technical capabilities */}
            <div className="space-y-4" role="list">
              {[
                { icon: Layers, title: 'Layered Architecture', desc: 'Clean separation of concerns with domain-driven design principles.' },
                { icon: Server, title: 'Scalable Infrastructure', desc: 'Cloud-native deployment on Vercel, AWS, or Kubernetes.' },
                { icon: Database, title: 'Type-Safe Data Layer', desc: 'Prisma ORM with PostgreSQL for end-to-end type safety.' },
                { icon: Cpu, title: 'Performance First', desc: 'React Server Components, edge caching, and ISR for sub-100ms TTFB.' },
              ].map((cap, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + ci * 0.08 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${primaryColor}10`, color: primaryColor }}>
                    <cap.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{cap.title}</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Services with tech badges */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {division.services.map((service, si) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + si * 0.05 }}
                  className="group p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <ServiceIcon icon={service.icon as keyof typeof serviceIcons} gradient={service.visualIdentity.gradient} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{service.title}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">{service.shortDescription}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-16">
                    {service.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: `${primaryColor}15`, color: primaryColor }}>
                        {tech}
                      </span>
                    ))}
                    {service.technologies.length > 4 && (
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800">
                        +{service.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href={`/contact?service=${division.id}`}>
                  Start a Project
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Visual Panel - RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {illustration && (
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl shadow-black/10 dark:shadow-black/30">
                <Image
                  src={illustration}
                  alt={`${division.title} development environment`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            )}

            {/* Floating code/tech badges */}
            <div className="absolute -top-6 -right-6 lg:-right-8 grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {['Next.js 14+', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS', 'Vercel', 'Docker', 'Kubernetes'].slice(0, 4).map((tech, ti) => (
                <motion.div
                  key={ti}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + ti * 0.08 }}
                  className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 shadow-lg shadow-black/5 text-center"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Tech Stack</p>
                  <p className="font-medium text-neutral-900 dark:text-white mt-0.5" style={{ color: primaryColor }}>{tech}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DetailedSectionC({ division }: { division: ServiceDivision }) {
  const primaryColor = division.visualIdentity.primaryColor;
  const gradient = division.visualIdentity.gradient;
  const illustration = divisionIllustrations[division.id];

  return (
    <section
      id={division.id}
      className="relative py-24 lg:py-32 bg-white dark:bg-neutral-950 overflow-hidden"
      aria-labelledby={`${division.id}-heading`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-brand-500/5 via-transparent to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Visual Panel - LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {illustration && (
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl shadow-black/10 dark:shadow-black/30">
                <Image
                  src={illustration}
                  alt={`${division.title} responsive website mockup`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            )}

            {/* Device mockup indicators */}
            <div className="absolute bottom-8 left-8 right-8 flex items-center justify-center gap-4">
              {[
                { icon: Monitor, label: 'Desktop', size: 'lg' },
                { icon: Tablet, label: 'Tablet', size: 'md' },
                { icon: Smartphone, label: 'Mobile', size: 'sm' },
              ].map((device, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + di * 0.1 }}
                  className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-xl px-5 py-3 shadow-lg shadow-black/5 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${primaryColor}10`, color: primaryColor }}>
                    <device.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Responsive</p>
                    <p className="font-medium text-neutral-900 dark:text-white">{device.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content Panel - RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8 pr-4 lg:pr-0"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl" style={{ background: `${primaryColor}10`, borderColor: `${primaryColor}20` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                {divisionIcons[division.id as keyof typeof divisionIcons]}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Division {division.number}</p>
                <h2 id={`${division.id}-heading`} className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mt-1 leading-snug">
                  {division.title}
                </h2>
              </div>
            </div>

            <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
              {division.description}
            </p>

            {/* Key differentiators */}
            <div className="grid sm:grid-cols-2 gap-4" role="list">
              {[
                { title: 'Performance Obsessed', desc: 'Core Web Vitals in the green. Every deploy.', metric: 'LCP < 1.2s' },
                { title: 'Conversion Focused', desc: 'A/B tested patterns, optimized funnels.', metric: '+23% avg. CR' },
                { title: 'Content Control', desc: 'Visual editing for marketing teams. No dev needed.', metric: 'Sanity/Contentful' },
                { title: 'Accessibility First', desc: 'WCAG 2.1 AA compliant out of the box.', metric: 'Audit ready' },
              ].map((diff, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + di * 0.08 }}
                  className="group p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${primaryColor}10`, color: primaryColor }}>
                      <CheckCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: `${primaryColor}15`, color: primaryColor }}>
                      {diff.metric}
                    </span>
                  </div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-1">{diff.title}</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">{diff.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Services showcase */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {division.services.map((service, si) => (
                <Link
                  key={service.id}
                  href={service.ctaHref}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-all duration-300"
                >
                  <ServiceIcon icon={service.icon as keyof typeof serviceIcons} gradient={service.visualIdentity.gradient} />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{service.title}</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">{service.shortDescription}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-neutral-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href={`/contact?service=${division.id}`}>
                  Discuss Your Project
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DetailedSectionD({ division }: { division: ServiceDivision }) {
  const primaryColor = division.visualIdentity.primaryColor;
  const gradient = division.visualIdentity.gradient;
  const illustration = divisionIllustrations[division.id];

  return (
    <section
      id={division.id}
      className="relative py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-950 overflow-hidden"
      aria-labelledby={`${division.id}-heading`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Content Panel - LEFT (alternating) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8 pr-4 lg:pr-0"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl" style={{ background: `${primaryColor}10`, borderColor: `${primaryColor}20` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: gradient }}>
                {divisionIcons[division.id as keyof typeof divisionIcons]}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Division {division.number}</p>
                <h2 id={`${division.id}-heading`} className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mt-1 leading-snug">
                  {division.title}
                </h2>
              </div>
            </div>

            <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
              {division.description}
            </p>

            {/* AI Capabilities */}
            <div className="space-y-4" role="list">
              {[
                { icon: BrainCircuit, title: 'RAG-Powered Intelligence', desc: 'Retrieval-augmented generation with your proprietary knowledge base.' },
                { icon: Workflow, title: 'Multi-Step Agent Reasoning', desc: 'Autonomous agents that plan, execute, and verify complex workflows.' },
                { icon: FileText, title: 'Vision-Language Document Parsing', desc: 'Extract structured data from PDFs, scans, forms, and invoices.' },
                { icon: Shield, title: 'Human-in-the-Loop Governance', desc: 'Confidence scoring, approval gates, and full audit trails.' },
              ].map((cap, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + ci * 0.08 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-purple-300/50 dark:hover:border-purple-700/50 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${primaryColor}10`, color: primaryColor }}>
                    <cap.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{cap.title}</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Services */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800" role="list">
              {division.services.map((service, si) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + si * 0.05 }}
                  className="group p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-purple-300/50 dark:hover:border-purple-700/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <ServiceIcon icon={service.icon as keyof typeof serviceIcons} gradient={service.visualIdentity.gradient} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{service.title}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">{service.shortDescription}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-16">
                    {service.benefits.slice(0, 3).map((benefit, bi) => (
                      <span key={bi} className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: `${primaryColor}15`, color: primaryColor }}>
                        {benefit}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href={`/contact?service=${division.id}`}>
                  Deploy AI Solution
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2" style={{ borderColor: primaryColor, color: primaryColor }}>
                <Link href="/portfolio">View Case Studies</Link>
              </Button>
            </div>
          </motion.div>

          {/* Visual Panel - RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {illustration && (
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl shadow-black/10 dark:shadow-black/30">
                <Image
                  src={illustration}
                  alt={`${division.title} AI workflow visualization`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            )}

            {/* AI metric badges */}
            <div className="absolute -top-6 -right-6 lg:-right-8 grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {[
                { label: 'Ticket Deflection', value: '60-80%' },
                { label: 'Response Time', value: '< 2s avg' },
                { label: 'Accuracy Rate', value: '94%+' },
                { label: 'Cost Reduction', value: '40-60%' },
              ].map((metric, mi) => (
                <motion.div
                  key={mi}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + mi * 0.08 }}
                  className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 shadow-lg shadow-black/5 text-center"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">AI Impact</p>
                  <p className="font-bold text-neutral-900 dark:text-white mt-0.5" style={{ color: primaryColor }}>{metric.value}</p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const DetailedSections: Record<string, React.FC<{ division: ServiceDivision }>> = {
  'business-automation': DetailedSectionA,
  'custom-software': DetailedSectionB,
  'website-ecommerce': DetailedSectionC,
  'ai-solutions': DetailedSectionD,
};

export function SolutionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 xl:py-32 bg-white dark:bg-neutral-950 overflow-hidden" aria-labelledby="solutions-hero-heading">
        {/* Background atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-transparent to-purple-500/8 dark:from-indigo-500/4 dark:to-purple-500/4" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '80px 80px' }} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-50 dark:to-neutral-950/50" aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-4xl mx-auto mb-16 lg:mb-20"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" aria-hidden="true" />
              Our Solutions
            </span>
            <h1 id="solutions-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white mb-6">
              Four Specialized Divisions.
              <br />
              <span className="gradient-text">One Partner.</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto mb-10">
              We don&apos;t do generic. Each division is a deep specialization with dedicated architects, proven frameworks, and domain expertise. Choose the one that matches your challenge &mdash; or combine them for complete digital transformation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="gap-2 min-w-[200px]">
                <Link href="/contact">
                  Discuss Your Project
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2 min-w-[200px]">
                <Link href="#business-automation">
                  Explore Divisions
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Division overview cards - Responsive grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 xl:gap-8">
              {serviceDivisions.map((division, index) => (
                <DivisionOverviewCard key={division.id} division={division} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      {serviceDivisions.map((division, index) => {
        const SectionComponent = DetailedSections[division.id] || DetailedSectionA;
        return (
          <motion.div
            key={division.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-150px' }}
            transition={{ duration: 0.5 }}
          >
            <SectionComponent division={division} />
          </motion.div>
        );
      })}

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 xl:py-32 bg-neutral-950 dark:bg-neutral-950 overflow-hidden" aria-labelledby="cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-500/10 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '80px 80px' }} aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/15 text-brand-400 dark:text-brand-400 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" aria-hidden="true" />
              Ready to Begin?
            </div>
            <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-5">
              Need Something Custom?
            </h2>
            <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Most projects span multiple divisions. Let&apos;s discuss your full requirements and design a tailored solution that delivers measurable business outcomes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="gap-2 min-w-[220px] bg-brand-600 hover:bg-brand-700">
                <Link href="/contact">
                  Start a Conversation
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2 min-w-[220px] border-neutral-700 text-neutral-300 hover:border-brand-400 hover:text-brand-400">
                <Link href="/portfolio">
                  View Our Work
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}