'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Zap, Shield, TrendingUp, Activity, BarChart3, Users, Award, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

/* ─────────────────────────────────────────────
   Static data
───────────────────────────────────────────── */
const trustBadges = [
  { icon: CheckCircle2, label: 'Production Ready' },
  { icon: Sparkles,    label: 'Modern Stack' },
  { icon: Zap,         label: 'High Performance' },
  { icon: Shield,      label: 'Secure by Default' },
];

const metrics = [
  { label: 'Active Leads',     value: '2,847', change: '+12%', positive: true, icon: Users },
  { label: 'Conversion Rate',  value: '24.3%', change: '+2.1%', positive: true, icon: BarChart3 },
  { label: 'Avg. Deal Size',   value: '₹1.2L', change: '+8%',  positive: true, icon: Award },
  { label: 'Pipeline Value',   value: '₹4.2Cr', change: '+18%', positive: true, icon: Globe },
];

const barHeights = [45, 52, 48, 61, 55, 67, 72, 68, 75, 82, 78, 85];

/* ─────────────────────────────────────────────
   Live pulse dot
───────────────────────────────────────────── */
function LivePulse() {
  const [active, setActive] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setActive(v => !v), 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <span
      className={`inline-block w-1.5 h-1.5 rounded-full transition-colors duration-1000 ${active ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-emerald-700'}`}
    />
  );
}

/* ─────────────────────────────────────────────
   Metric row inside dashboard card
───────────────────────────────────────────── */
function MetricRow({
  label, value, change, positive, icon: Icon,
}: {
  label: string; value: string; change: string; positive: boolean; icon: React.ElementType;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
          <Icon className="w-4 h-4 text-brand-400" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest leading-none mb-0.5">{label}</p>
          <p className="text-sm font-semibold text-white leading-none">{value}</p>
        </div>
      </div>
      <span
        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
          positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
        }`}
      >
        {change}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Floating status pill
───────────────────────────────────────────── */
function FloatingStatusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, x: 12 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: 'easeOut' }}
      className="absolute -bottom-5 -left-6 z-20 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-neutral-900/90 border border-white/10 backdrop-blur-xl shadow-xl"
    >
      <LivePulse />
      <div>
        <p className="text-[10px] text-neutral-500 leading-none mb-0.5">System Status</p>
        <p className="text-xs font-medium text-white leading-none">All services operational</p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Floating notification pill
───────────────────────────────────────────── */
function FloatingNotifCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12, x: -12 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.7, delay: 1.3, ease: 'easeOut' }}
      className="absolute -top-4 -right-5 z-20 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-neutral-900/90 border border-white/10 backdrop-blur-xl shadow-xl"
    >
      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-500/20">
        <Activity className="w-3.5 h-3.5 text-brand-400" aria-hidden="true" />
      </div>
      <div>
        <p className="text-[10px] text-neutral-500 leading-none mb-0.5">New lead</p>
        <p className="text-xs font-medium text-white leading-none">Real Estate • Mumbai</p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Dashboard card (right column) - Original version
───────────────────────────────────────────── */
function DashboardCard({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80, scale: 0.96, rotateY: 15 }}
      animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
      transition={{ duration: reducedMotion ? 0 : 1.2, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative"
      style={{ perspective: 1000 }}
    >
      {/* Subtle glow behind card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
        className="absolute inset-0 rounded-2xl blur-[60px] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, #6366f1 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/80 backdrop-blur-2xl"
        style={{
          boxShadow: '0 32px 64px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.03]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <div className="flex-1 mx-2 h-5 rounded bg-white/[0.06] flex items-center px-3">
            <span className="text-[10px] text-neutral-500 font-mono tracking-wide">dashboard.techvantage.io</span>
          </div>
          <TrendingUp className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
        </div>

        {/* Metric rows */}
        <div className="px-5 pt-3 pb-1">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: reducedMotion ? 0 : 1.1 + idx * 0.08, ease: 'easeOut' }}
            >
              <MetricRow {...m} />
            </motion.div>
          ))}
        </div>

        {/* Bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4, ease: 'easeOut' }}
          className="px-5 pb-5 pt-3"
        >
          <p className="text-[10px] text-neutral-600 uppercase tracking-widest mb-3 flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            Revenue Pipeline
          </p>
          <div className="flex items-end justify-between gap-1 h-20">
            {barHeights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: `${h}%`, opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.8 + i * 0.05,
                  ease: 'easeOut',
                }}
                className="flex-1 rounded-sm bg-gradient-to-t from-brand-600 to-brand-400 min-w-0"
                style={{ minHeight: 3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating status indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10, x: 10 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 1.3, ease: 'easeOut' }}
        className="absolute -bottom-5 -left-6 z-20 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-neutral-900/90 border border-white/10 backdrop-blur-xl shadow-xl"
      >
        <LivePulse />
        <div>
          <p className="text-[10px] text-neutral-500 leading-none mb-0.5">System Status</p>
          <p className="text-xs font-medium text-white leading-none">All services operational</p>
        </div>
      </motion.div>

      {/* Floating notification */}
      <motion.div
        initial={{ opacity: 0, y: -10, x: -10 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: 'easeOut' }}
        className="absolute -top-4 -right-5 z-20 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-neutral-900/90 border border-white/10 backdrop-blur-xl shadow-xl"
      >
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-500/20">
          <Activity className="w-3.5 h-3.5 text-brand-400" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[10px] text-neutral-500 leading-none mb-0.5">New lead</p>
          <p className="text-xs font-medium text-white leading-none">Real Estate • Mumbai</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Ambient dot-grid + glow background (original)
───────────────────────────────────────────── */
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #a5b4fc 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
      {/* Indigo glow — top left */}
      <div className="absolute -top-40 -left-40 w-[680px] h-[680px] rounded-full bg-indigo-600/20 blur-[130px]" />
      {/* Purple glow — centre right */}
      <div className="absolute top-1/3 right-0 w-[560px] h-[560px] rounded-full bg-purple-600/15 blur-[120px]" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-neutral-950 to-transparent" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Hero export
───────────────────────────────────────────── */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  function fadeUp(delay = 0) {
    return {
      initial: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: prefersReducedMotion ? 0 : 0.65,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      },
    };
  }

  return (
    <section
      className="relative flex items-center min-h-screen overflow-hidden bg-neutral-950 pt-16"
      aria-labelledby="hero-heading"
    >
      <GridBackground />

      <div className="relative z-10 w-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 lg:gap-20 items-center justify-between">

          {/* ── LEFT: Copy ── */}
          <div className="flex flex-col items-start">

            {/* Badge */}
            <motion.div {...fadeUp(0)}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-xs font-medium tracking-wide hover:bg-brand-500/20 transition-colors"
              >
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                New: Leadify CRM v2.0
                <span className="text-brand-500/60 ml-0.5" aria-hidden="true">→</span>
              </Link>
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-heading"
              {...fadeUp(0.1)}
              className="mt-7 text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-extrabold leading-[1.06] tracking-tight text-white"
            >
              Technology That<br />
              Moves Your{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c084fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Business Forward.
              </span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-lg"
            >
              We design and build intelligent software, business automation systems and digital
              experiences that help ambitious businesses simplify operations and accelerate growth.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2 h-12 px-6 text-sm font-semibold rounded-xl">
                <Link href="/contact">
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 h-12 px-6 text-sm font-semibold rounded-xl border-white/15 text-neutral-200 hover:bg-white/5 hover:border-white/25 bg-transparent"
              >
                <Link href="/portfolio">
                  Explore Our Work
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              {...fadeUp(0.4)}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
            >
              {trustBadges.map((badge) => (
                <span key={badge.label} className="flex items-center gap-2 text-xs text-neutral-500">
                  <badge.icon className="w-3.5 h-3.5 text-brand-400 shrink-0" aria-hidden="true" />
                  {badge.label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Dashboard card (desktop only) ── */}
          <div className="hidden lg:block justify-self-end w-full max-w-[480px]">
            <DashboardCard reducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-neutral-600"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}