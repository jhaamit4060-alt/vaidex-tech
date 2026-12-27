'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  Rocket,
  Lock,
  Wallet,
  MessageSquareCheck,
  PlugZap,
  ShieldCheck,
  Check,
  X,
  Minus,
  ArrowRight,
} from 'lucide-react';

const differentiators = [
  {
    number: '01',
    icon: Rocket,
    title: '2× Faster via In-House IP',
    description:
      'Because we built Leadify CRM, Kyra GST Billing & Inventory ERP, and Mindora, we don\'t reinvent auth, RBAC, tax engines, or pipelines from scratch.',
  },
  {
    number: '02',
    icon: Wallet,
    title: 'Zero Per-User SaaS Tax',
    description:
      'Off-the-shelf CRMs punish your growth by charging ₹1,500–₹5,000 per user every month. With us, add 10 or 500 team members for ₹0 extra licensing fees.',
  },
  {
    number: '03',
    icon: Lock,
    title: '100% Code, Repo & Data Ownership',
    description:
      'No vendor lock-in. You get full GitHub repository access, cloud database control, and complete intellectual property rights upon delivery.',
  },
  {
    number: '04',
    icon: PlugZap,
    title: 'India & Global Stack Native',
    description:
      'Pre-hardened integrations for WhatsApp Business Cloud API, Razorpay, Stripe, GST invoicing, and custom webhooks that work reliably at peak load.',
  },
  {
    number: '05',
    icon: MessageSquareCheck,
    title: 'Direct Architect Access',
    description:
      'Zero junior account managers playing telephone. You collaborate directly with the senior engineers designing your database and shipping your sprints.',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: '90-Day Bug-Free Warranty',
    description:
      'Every production release is backed by milestone-locked pricing, automated QA checks, and 90 days of complimentary post-launch bug resolution.',
  },
];

type CellState = { status: 'yes' | 'partial' | 'no'; text: string };

const comparisonRows: Array<{
  criteria: string;
  us: CellState;
  freelancer: CellState;
  agency: CellState;
  saas: CellState;
}> = [
  {
    criteria: '100% Source Code & IP Ownership',
    us: { status: 'yes', text: 'Full repo & DB owned by you' },
    freelancer: { status: 'partial', text: 'Often undocumented / messy' },
    agency: { status: 'partial', text: 'Often locked behind retainers' },
    saas: { status: 'no', text: 'Never — you rent forever' },
  },
  {
    criteria: 'Per-User Monthly Licensing Cost',
    us: { status: 'yes', text: '₹0 per seat — unlimited users' },
    freelancer: { status: 'yes', text: '₹0 per seat' },
    agency: { status: 'yes', text: '₹0 per seat' },
    saas: { status: 'no', text: 'Expensive per-seat tax as you grow' },
  },
  {
    criteria: 'Built Around Your Exact Workflow',
    us: { status: 'yes', text: '100% tailored to your process' },
    freelancer: { status: 'partial', text: 'Limited to basic plugins' },
    agency: { status: 'yes', text: 'Slow & costly change requests' },
    saas: { status: 'no', text: 'Forces you into rigid templates' },
  },
  {
    criteria: 'Speed to Production Launch',
    us: { status: 'yes', text: '2–8 wks (accelerated by our IP)' },
    freelancer: { status: 'no', text: 'Unpredictable / ghosting risk' },
    agency: { status: 'no', text: '4–6+ months of bureaucracy' },
    saas: { status: 'partial', text: 'Fast setup, months of workarounds' },
  },
  {
    criteria: 'Direct Senior Engineer Access',
    us: { status: 'yes', text: 'Direct Slack / WhatsApp / Sprint calls' },
    freelancer: { status: 'yes', text: 'Direct, but single point of failure' },
    agency: { status: 'no', text: 'Filtered by sales/account managers' },
    saas: { status: 'no', text: 'Generic ticket queue' },
  },
  {
    criteria: 'Post-Launch Warranty & Scalability',
    us: { status: 'yes', text: '90-day warranty + SLA options' },
    freelancer: { status: 'no', text: 'Rarely available after payout' },
    agency: { status: 'partial', text: 'High monthly retainer required' },
    saas: { status: 'partial', text: 'Platform uptime only' },
  },
];

function StatusBadge({ cell, highlight = false }: { cell: CellState; highlight?: boolean }) {
  const IconComp = cell.status === 'yes' ? Check : cell.status === 'partial' ? Minus : X;
  const iconColors =
    cell.status === 'yes'
      ? highlight
        ? 'bg-emerald-500 text-white'
        : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
      : cell.status === 'partial'
      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
      : 'bg-red-500/15 text-red-600 dark:text-red-400';

  return (
    <div className="flex items-start gap-2.5">
      <span className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${iconColors}`}>
        <IconComp className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
      </span>
      <span
        className={
          highlight
            ? 'text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white'
            : 'text-xs sm:text-sm text-neutral-600 dark:text-neutral-400'
        }
      >
        {cell.text}
      </span>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 lg:py-32 bg-neutral-50/60 dark:bg-neutral-950/80 border-t border-neutral-200/80 dark:border-neutral-800 scroll-mt-24"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            The Unfair Advantage
          </span>
          <h2
            id="why-choose-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Why Ambitious Teams Choose <span className="gradient-text">VaidexTech Over Alternatives</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Most businesses get stuck choosing between unreliable freelancers, overpriced slow agencies, or rigid per-user SaaS tools. We engineered a better model.
          </p>
        </motion.div>

        {/* 6 Concrete Differentiators */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {differentiators.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
            >
              <Card
                variant="outlined"
                padding="lg"
                className="h-full relative overflow-hidden group bg-white dark:bg-neutral-900 hover:border-brand-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center text-brand-600 dark:text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-neutral-300 dark:text-neutral-700 group-hover:text-brand-500/50 transition-colors">
                    {item.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* Comparison Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-6 sm:px-8 border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                Side-by-Side: Why We Are the Right Fit
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                Compare total cost of ownership, speed, and reliability before you commit.
              </p>
            </div>
            <Button size="sm" asChild className="gap-1.5 self-start sm:self-auto">
              <Link href="/contact">
                Compare For Your Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-950/50">
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 w-[23%]">
                    Decision Factor
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-50/70 dark:bg-brand-950/30 w-[23%]">
                    VaidexTech
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 w-[18%]">
                    Freelancers
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 w-[18%]">
                    Traditional Agencies
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 w-[18%]">
                    Generic Per-Seat SaaS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/80 dark:divide-neutral-800">
                {comparisonRows.map((row) => (
                  <tr key={row.criteria} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                    <td className="py-4 px-6 text-sm font-semibold text-neutral-900 dark:text-white">
                      {row.criteria}
                    </td>
                    <td className="py-4 px-6 bg-brand-50/40 dark:bg-brand-950/20">
                      <StatusBadge cell={row.us} highlight />
                    </td>
                    <td className="py-4 px-5">
                      <StatusBadge cell={row.freelancer} />
                    </td>
                    <td className="py-4 px-5">
                      <StatusBadge cell={row.agency} />
                    </td>
                    <td className="py-4 px-5">
                      <StatusBadge cell={row.saas} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
