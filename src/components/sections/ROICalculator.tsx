'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, CheckCircle2, TrendingDown, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

function formatINR(amount: number) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function ROICalculator() {
  const [teamSize, setTeamSize] = useState(20);
  const [perSeatCost, setPerSeatCost] = useState(1800);
  const [years, setYears] = useState<1 | 2 | 3>(3);

  const stats = useMemo(() => {
    const months = years * 12;
    const totalSaasSpend = teamSize * perSeatCost * months;
    // Typical custom CRM / internal platform one-time investment scales modestly with complexity
    const customBuildCost = teamSize <= 25 ? 29999 : teamSize <= 60 ? 49999 : 79999;
    // Hosting + managed maintenance estimate (~₹1,499/mo)
    const infraCost = 1499 * months;
    const totalCustomCost = customBuildCost + infraCost;
    const netSavings = totalSaasSpend - totalCustomCost;
    const breakEvenMonths = Math.max(1, Math.ceil(customBuildCost / Math.max(1, teamSize * perSeatCost - 1499)));

    return {
      totalSaasSpend,
      customBuildCost,
      totalCustomCost,
      netSavings,
      breakEvenMonths,
    };
  }, [teamSize, perSeatCost, years]);

  return (
    <section
      id="roi-calculator"
      className="py-20 lg:py-28 bg-white dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 scroll-mt-20"
      aria-labelledby="roi-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            <Calculator className="w-4 h-4" />
            ROI Calculator
          </span>
          <h2
            id="roi-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight mb-4"
          >
            Stop Paying the <span className="gradient-text">Per-Seat SaaS Tax</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
            See how much your business saves by owning a custom CRM or operations platform instead of renting per-user SaaS licenses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label htmlFor="team-size-range" className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Team Members / Staff Seats
                </label>
                <span className="px-3 py-1 rounded-lg bg-brand-600 text-white text-sm font-bold font-mono">
                  {teamSize} users
                </span>
              </div>
              <input
                id="team-size-range"
                type="range"
                min={5}
                max={100}
                step={5}
                value={teamSize}
                onChange={e => setTeamSize(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1.5">
                <span>5 users</span>
                <span>50 users</span>
                <span>100 users</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label htmlFor="seat-cost-range" className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Current Per-User Monthly SaaS Fee
                </label>
                <span className="px-3 py-1 rounded-lg bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white text-sm font-bold font-mono">
                  ₹{perSeatCost.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <input
                id="seat-cost-range"
                type="range"
                min={500}
                max={5000}
                step={100}
                value={perSeatCost}
                onChange={e => setPerSeatCost(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1.5">
                <span>₹500/seat</span>
                <span>₹2,500/seat</span>
                <span>₹5,000/seat</span>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-neutral-900 dark:text-white mb-3">
                Comparison Horizon
              </span>
              <div className="grid grid-cols-3 gap-3">
                {([1, 2, 3] as const).map(yr => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYears(yr)}
                    className={cn(
                      'py-2.5 px-4 rounded-xl text-sm font-semibold border transition-all',
                      years === yr
                        ? 'bg-brand-600 border-brand-600 text-white shadow-glow'
                        : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500/50'
                    )}
                  >
                    {yr} {yr === 1 ? 'Year' : 'Years'}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Unlimited staff accounts included</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-500 shrink-0" />
                <span>100% source code & IP ownership</span>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white border border-neutral-800 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-brand-600/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="space-y-6 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
                  {years}-Year Cost Comparison
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium border border-emerald-500/25">
                  <TrendingDown className="w-3.5 h-3.5" />
                  Payback in ~{stats.breakEvenMonths} mo
                </span>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <p className="text-xs text-neutral-400 mb-1">Per-Seat SaaS Rent ({years} yrs)</p>
                  <p className="text-2xl font-bold text-red-400 line-through decoration-red-400/60">
                    {formatINR(stats.totalSaasSpend)}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <p className="text-xs text-neutral-400 mb-1">
                    Custom Owned Build + Cloud Hosting ({years} yrs)
                  </p>
                  <p className="text-2xl font-bold text-white">
                    {formatINR(stats.totalCustomCost)}
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    Includes ~{formatINR(stats.customBuildCost)} one-time build + ₹1,499/mo care & hosting
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-500/15 to-brand-500/15 border border-emerald-500/30">
                <p className="text-xs uppercase tracking-wider text-emerald-300 font-semibold mb-1">
                  Estimated Net Savings
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  {stats.netSavings > 0 ? formatINR(stats.netSavings) : 'Custom Scope'}
                </p>
                <p className="text-xs text-neutral-300 mt-1">
                  {stats.netSavings > 0
                    ? 'Plus you own an appreciating software asset forever.'
                    : 'Ideal when workflows require bespoke automation beyond off-the-shelf tools.'}
                </p>
              </div>
            </div>

            <div className="pt-6 relative">
              <Button size="lg" className="w-full gap-2" asChild>
                <Link href="/contact?service=business-automation&budget=10k-25k">
                  Lock In Your Custom Build Scope
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
