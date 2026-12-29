'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CheckCircle2, Globe, Database, Cpu, ShieldCheck, Clock, Code2, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

const engagementTiers = [
  {
    id: 'rapid-launch',
    badge: '2–4 Weeks Delivery',
    title: 'Conversion Websites & Storefronts',
    idealFor: 'Clinics, Hotels, D2C Brands & B2B Wholesale',
    investment: 'Starts at ₹25k – ₹75k',
    icon: Globe,
    featured: false,
    description:
      'High-speed, mobile-first Next.js websites and e-commerce stores engineered to convert visitors into direct bookings, orders, and wholesale enquiries.',
    deliverables: [
      'Custom brand UI (zero slow WordPress themes)',
      'Razorpay / Stripe / Direct booking funnel',
      'Automated WhatsApp & email enquiry alerts',
      'Local & technical SEO + sub-1.5s load speed',
      'Full admin / CMS control + 100% code ownership',
    ],
    ctaLabel: 'Plan Your Storefront / Site',
    ctaHref: '/contact?service=website-ecommerce&budget=25k-75k',
  },
  {
    id: 'operations-engine',
    badge: 'Most Popular • 4–8 Weeks',
    title: 'Custom CRM & Workflow Automation',
    idealFor: 'Growing Sales Teams, Institutes, Real Estate & Service Firms',
    investment: 'Typical Range: ₹75k – ₹2.5L',
    icon: Database,
    featured: true,
    description:
      'Replace messy spreadsheets and expensive per-seat CRMs with a tailored operations system — powered by our proven Leadify CRM core.',
    deliverables: [
      'Custom Kanban pipelines, lead scoring & RBAC',
      'Official WhatsApp Business Cloud API automation',
      'Automated follow-ups, invoicing & team dashboards',
      'Unlimited staff accounts — ₹0 per-user monthly fee',
      'Direct API sync with your website, ads & payment tools',
    ],
    ctaLabel: 'Automate Your Operations',
    ctaHref: '/contact?service=business-automation&budget=75k-1.5l',
  },
  {
    id: 'saas-ai-partner',
    badge: '6–12+ Weeks / Sprint Retainer',
    title: 'Custom SaaS & AI Product Engineering',
    idealFor: 'Startup Founders & Scaling Enterprises',
    investment: 'Custom Milestone Scope (₹2L+)',
    icon: Cpu,
    featured: false,
    description:
      'End-to-end architecture and full-stack delivery for multi-tenant SaaS products, internal enterprise portals, and autonomous AI agent workflows.',
    deliverables: [
      'Multi-tenant PostgreSQL + Prisma + Next.js stack',
      'Subscription billing, workspaces & public REST/tRPC APIs',
      'RAG knowledge bots, document AI & LangGraph agents',
      'CI/CD pipelines, Docker/cloud deploy & observability',
      'Dedicated senior architect + 2-week sprint demos',
    ],
    ctaLabel: 'Scope Your SaaS / AI Build',
    ctaHref: '/contact?service=custom-software&budget=1.5l-3l',
  },
];

const guarantees = [
  { icon: Code2, label: 'Day-1 GitHub Repo Visibility' },
  { icon: ShieldCheck, label: 'NDA & 100% IP Transfer' },
  { icon: Clock, label: 'Milestone-Locked Pricing' },
  { icon: Award, label: '90-Day Post-Launch Warranty' },
];

export function EngagementModels() {
  return (
    <section
      id="engagement-models"
      className="py-20 lg:py-32 bg-white dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 scroll-mt-24"
      aria-labelledby="engagement-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="section-eyebrow inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-4">
            Clear Scope &amp; Timelines
          </span>
          <h2
            id="engagement-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Transparent Ways to <span className="gradient-text">Work With Us</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            No black-box quotes or surprise retainers. Pick the engagement track that matches your current stage — every track includes fixed milestone deliverables and full code ownership.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {engagementTiers.map((tier, index) => (
            <motion.article
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex"
            >
              <Card
                variant="outlined"
                padding="lg"
                className={cn(
                  'w-full flex flex-col justify-between relative overflow-hidden transition-all duration-300',
                  tier.featured
                    ? 'bg-[#0B1120] dark:bg-neutral-900 text-white border-2 border-brand-500 dark:border-brand-500 shadow-2xl shadow-brand-500/20 lg:-translate-y-2'
                    : 'bg-white dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800 shadow-premium hover:shadow-premium-hover hover:border-brand-500/40'
                )}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={cn(
                        'w-12 h-12 rounded-2xl flex items-center justify-center',
                        tier.featured
                          ? 'bg-brand-500/20 text-brand-300'
                          : 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400'
                      )}
                    >
                      <tier.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-xs font-semibold',
                        tier.featured
                          ? 'bg-brand-500 text-white'
                          : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700'
                      )}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={cn(
                        'text-2xl font-bold tracking-tight',
                        tier.featured ? 'text-white' : 'text-neutral-900 dark:text-white'
                      )}
                    >
                      {tier.title}
                    </h3>
                    <p
                      className={cn(
                        'text-xs font-medium mt-1.5',
                        tier.featured ? 'text-brand-300' : 'text-brand-600 dark:text-brand-400'
                      )}
                    >
                      Best for: {tier.idealFor}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'py-3 px-4 rounded-xl border text-sm font-semibold tabular-nums',
                      tier.featured
                        ? 'bg-white/5 border-white/10 text-emerald-300'
                        : 'bg-white dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-800 text-neutral-900 dark:text-white'
                    )}
                  >
                    {tier.investment}
                  </div>

                  <p
                    className={cn(
                      'text-sm leading-relaxed',
                      tier.featured ? 'text-neutral-300' : 'text-neutral-600 dark:text-neutral-400'
                    )}
                  >
                    {tier.description}
                  </p>

                  <ul
                    className={cn(
                      'space-y-2.5 pt-4 border-t',
                      tier.featured ? 'border-white/10' : 'border-neutral-200 dark:border-neutral-800'
                    )}
                    role="list"
                  >
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          'flex items-start gap-2.5 text-sm',
                          tier.featured ? 'text-neutral-200' : 'text-neutral-700 dark:text-neutral-300'
                        )}
                      >
                        <CheckCircle2
                          className={cn(
                            'w-4 h-4 shrink-0 mt-0.5',
                            tier.featured ? 'text-emerald-400' : 'text-brand-600 dark:text-brand-400'
                          )}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-7 mt-6">
                  <Button
                    asChild
                    size="lg"
                    variant={tier.featured ? 'primary' : 'outline'}
                    className={cn(
                      'w-full gap-2 justify-center',
                      tier.featured && 'bg-brand-600 hover:bg-brand-500 text-white border-0'
                    )}
                  >
                    <Link href={tier.ctaHref}>
                      {tier.ctaLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* Delivery Guarantees Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {guarantees.map((g) => (
            <div key={g.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <g.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-sm font-semibold text-neutral-900 dark:text-white">{g.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
