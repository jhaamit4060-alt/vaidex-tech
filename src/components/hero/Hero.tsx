'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Shield,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';

/**
 * Background video: full-bleed on mobile, right ~55% on tablet/desktop.
 * Mounted 200ms after hydration; falls back to static image on reduced motion or Data Saver / 2G.
 * Put your own files at public/videos/hero.webm and public/videos/hero.mp4
 */
function HeroVideo({ reducedMotion }: { reducedMotion: boolean }) {
  const [ready, setReady] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return;
    }

    const t = setTimeout(() => setReady(true), 200);
    return () => clearTimeout(t);
  }, []);

  if (reducedMotion) {
    return (
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute right-0 top-0 h-full w-full md:w-[55%]">
          <Image
            src="/images/leadify-crm-dashboard.png"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 100vw, 55vw"
            className="object-cover opacity-50"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      <div
        className={`absolute right-0 top-0 h-full w-full md:w-[55%] transition-opacity duration-700 ${
          canPlay ? 'opacity-0' : 'opacity-45'
        }`}
      >
        <Image
          src="/images/leadify-crm-dashboard.png"
          alt=""
          fill
          priority
          sizes="(max-width: 767px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
      {ready && (
        <video
          className={`absolute right-0 top-0 h-full w-full md:w-[55%] object-cover transition-opacity duration-700 ${
            canPlay ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/leadify-crm-dashboard.png"
          onCanPlay={() => setCanPlay(true)}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}

const trustBadges = [
  { icon: Lock, label: '100% Code Ownership' },
  { icon: Sparkles, label: '₹0 Per-Seat SaaS Tax' },
  { icon: Zap, label: 'Milestone Delivery' },
  { icon: Shield, label: '90-Day Warranty' },
];

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #a5b4fc 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
      <div className="absolute -top-40 -left-40 w-[680px] h-[680px] rounded-full bg-indigo-600/20 blur-[130px]" />
      <div className="absolute top-1/3 right-0 w-[560px] h-[560px] rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-neutral-950 to-transparent" />
    </div>
  );
}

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
      className="relative flex items-center min-h-[88svh] md:min-h-screen overflow-hidden bg-neutral-950 pt-16"
      aria-labelledby="hero-heading"
    >
      <GridBackground />
      <HeroVideo reducedMotion={!!prefersReducedMotion} />
      {/* Left-to-right fade on tablet/desktop so text stays readable over the video */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #0a0a0a, #0a0a0a 55%, rgba(10,10,10,0.8) 68%, rgba(10,10,10,0.3) 85%, rgba(10,10,10,0))',
        }}
      />
      {/* Mobile-only scrim so text stays readable over the full-bleed video */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 z-[1] pointer-events-none bg-neutral-950/70"
      />

      <div className="relative z-10 w-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-2xl">
          {/* ── LEFT: Copy & Self-Selection ── */}
          <div className="flex flex-col items-start">
            {/* Proof Eyebrow */}
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/products#leadify-crm"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-xs font-medium tracking-wide hover:bg-brand-500/20 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                13+ Production Systems • Leadify CRM &amp; Kyra ERP
                <span className="text-brand-400 ml-0.5" aria-hidden="true">→</span>
              </Link>
            </motion.div>

            {/* Clear 5-Second Headline */}
            <motion.h1
              id="hero-heading"
              {...fadeUp(0.1)}
              className="mt-6 text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-extrabold leading-[1.06] tracking-tight text-white max-w-2xl"
            >
              Custom Software &amp; AI{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c084fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                You Own 100%.
              </span>
            </motion.h1>

            {/* Outcome-Focused Sub-copy */}
            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 text-lg sm:text-xl text-neutral-300 leading-relaxed max-w-xl"
            >
              We engineer custom CRMs, WhatsApp automation, and scalable SaaS platforms — with full source code ownership and zero per-seat fees.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div {...fadeUp(0.28)} className="mt-9 flex flex-wrap gap-4">
              <Magnetic>
                <Button asChild size="lg" className="gap-2 h-12 px-6 text-sm font-semibold rounded-xl shadow-glow">
                  <Link href="/contact">
                    Start Your Project
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
              </Magnetic>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 h-12 px-6 text-sm font-semibold rounded-xl border-white/25 !text-white hover:bg-white/10 hover:border-white/40 bg-white/[0.04]"
              >
                <Link href="/portfolio">
                  View Live Systems
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>

            {/* Risk-Reversal Guarantees */}
            <motion.div {...fadeUp(0.4)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
              {trustBadges.map((badge) => (
                <span key={badge.label} className="flex items-center gap-2 text-xs text-neutral-400">
                  <badge.icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  {badge.label}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
