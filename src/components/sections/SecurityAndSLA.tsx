'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Lock, FileCode2, Server } from 'lucide-react';

const standards = [
  {
    icon: Lock,
    title: 'Mutual NDA Before Discovery',
    description:
      'Your workflows, pricing models, and proprietary ideas are protected under a signed NDA from our very first call.',
  },
  {
    icon: FileCode2,
    title: '100% Source Code & IP Ownership',
    description:
      'Clean Git repositories, documentation, and full intellectual property transfer on completion — zero vendor lock-in.',
  },
  {
    icon: ShieldCheck,
    title: 'DPDP & GDPR-Ready Security',
    description:
      'Role-based access control, encrypted payloads, JWT/session hardening, and audit trails engineered by default.',
  },
  {
    icon: Server,
    title: 'CI/CD & 90-Day Warranty',
    description:
      'Automated staging previews, zero-downtime deployments, and 90 days of post-launch bug-fix warranty included.',
  },
];

export function SecurityAndSLA() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-[#0B1120] text-white overflow-hidden"
      aria-labelledby="security-sla-heading"
    >
      {/* Subtle architectural background glow & hairline grid */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-brand-600/15 blur-[120px]" />
        <div className="absolute -bottom-32 left-10 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="section-eyebrow inline-block px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 mb-4">
              Enterprise-Grade Standards
            </span>
            <h2
              id="security-sla-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight"
            >
              Security, Ownership &amp;{' '}
              <span className="text-brand-300">Delivery Guarantees</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300/90 max-w-md leading-relaxed">
            Every engagement follows strict engineering governance so your software is audit-ready, secure, and 100% yours from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {standards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-brand-400/40 hover:bg-white/[0.06] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-500/15 border border-brand-400/20 text-brand-300 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-white mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300/85 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
