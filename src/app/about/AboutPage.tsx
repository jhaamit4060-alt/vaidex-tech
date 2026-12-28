'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { companyInfo, technologyExpertise } from '@/data/company';
import { projects as portfolioProjects } from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { DevelopmentTimeline } from '@/components/sections/DevelopmentTimeline';
import { ArrowRight, CheckCircle, Target, Eye, Handshake, BookOpen, Lightbulb, Code, Server, Database, Cloud, Zap, Shield, GitBranch, Globe, Users, Layers, Clock, Rocket, GitMerge, Share2, Box, PlugZap, MessageSquare, Gauge, BarChart3, Bot, Workflow, BrainCircuit, FileText, LayoutDashboard, Cpu } from 'lucide-react';

const valueIcons = {
  'Engineering Excellence': Code,
  'Business First': Target,
  'Radical Transparency': Eye,
  'Long-Term Partnership': Handshake,
  'Continuous Learning': BookOpen,
  'Pragmatic Innovation': Lightbulb,
};

const techCategoryIcons = {
  'Frontend Development': LayoutDashboard,
  'Backend Development': Server,
  'Database & Cloud': Database,
  'AI & Automation': Zap,
  'Tools & Integrations': GitBranch,
};

const techLogos: Record<string, React.ReactNode> = {
  'Next.js 14+': <Code className="h-4 w-4" />,
  'React 18': <Code className="h-4 w-4" />,
  'TypeScript': <Code className="h-4 w-4" />,
  'Tailwind CSS': <LayoutDashboard className="h-4 w-4" />,
  'Framer Motion': <Zap className="h-4 w-4" />,
  'React Three Fiber': <Box className="h-4 w-4" />,
  'Storybook': <BookOpen className="h-4 w-4" />,
  'Node.js': <Server className="h-4 w-4" />,
  'PostgreSQL': <Database className="h-4 w-4" />,
  'Prisma ORM': <Layers className="h-4 w-4" />,
  'tRPC': <GitBranch className="h-4 w-4" />,
  'GraphQL': <GitMerge className="h-4 w-4" />,
  'REST APIs': <PlugZap className="h-4 w-4" />,
  'Redis': <Database className="h-4 w-4" />,
  'RabbitMQ': <MessageSquare className="h-4 w-4" />,
  'MySQL': <Database className="h-4 w-4" />,
  'MongoDB': <Database className="h-4 w-4" />,
  'ClickHouse': <Database className="h-4 w-4" />,
  'Vector DBs': <Cpu className="h-4 w-4" />,
  'Vercel': <Globe className="h-4 w-4" />,
  'AWS': <Cloud className="h-4 w-4" />,
  'Docker': <Box className="h-4 w-4" />,
  'Kubernetes': <Layers className="h-4 w-4" />,
  'OpenAI API': <BrainCircuit className="h-4 w-4" />,
  'Anthropic Claude': <Bot className="h-4 w-4" />,
  'LangChain': <GitBranch className="h-4 w-4" />,
  'LangGraph': <Workflow className="h-4 w-4" />,
  'RAG Pipelines': <FileText className="h-4 w-4" />,
  'Fine-tuning': <Cpu className="h-4 w-4" />,
  'Embeddings': <BrainCircuit className="h-4 w-4" />,
  'GitHub Actions': <GitBranch className="h-4 w-4" />,
  'Prometheus': <Gauge className="h-4 w-4" />,
  'Grafana': <BarChart3 className="h-4 w-4" />,
  'Sentry': <Shield className="h-4 w-4" />,
  'Git': <GitBranch className="h-4 w-4" />,
  'Cloudflare': <Shield className="h-4 w-4" />,
};

const techCategories = [
  {
    id: 'frontend',
    title: 'Frontend & Interfaces',
    shortLabel: 'Frontend',
    description: 'Sub-second, accessible web apps and interactive dashboards engineered for conversion and speed.',
    accentIcon: 'from-indigo-500 to-blue-600',
    accentText: 'text-indigo-300',
    accentBorder: 'hover:border-indigo-400/40',
    chipHover: 'hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white',
    items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Three Fiber'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    shortLabel: 'Backend',
    description: 'Type-safe server architectures, real-time webhooks, and resilient integrations built to scale cleanly.',
    accentIcon: 'from-emerald-500 to-teal-600',
    accentText: 'text-emerald-300',
    accentBorder: 'hover:border-emerald-400/40',
    chipHover: 'hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white',
    items: ['Node.js', 'Prisma ORM', 'tRPC', 'REST APIs', 'GraphQL', 'RabbitMQ'],
  },
  {
    id: 'data-cloud',
    title: 'Databases & Cloud',
    shortLabel: 'Data & Cloud',
    description: 'Multi-tenant relational, document, and vector storage deployed on modern global edge infrastructure.',
    accentIcon: 'from-sky-500 to-cyan-600',
    accentText: 'text-sky-300',
    accentBorder: 'hover:border-sky-400/40',
    chipHover: 'hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Vector DBs', 'AWS', 'Vercel'],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    shortLabel: 'AI & Agents',
    description: 'Production RAG systems, autonomous multi-step agents, and document parsing with human-in-the-loop safety.',
    accentIcon: 'from-purple-500 to-violet-600',
    accentText: 'text-purple-300',
    accentBorder: 'hover:border-purple-400/40',
    chipHover: 'hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white',
    items: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'LangGraph', 'RAG Pipelines', 'Embeddings'],
  },
  {
    id: 'devops',
    title: 'DevOps & Observability',
    shortLabel: 'DevOps',
    description: 'Automated CI/CD pipelines, containerization, uptime monitoring, and security hardening from day one.',
    accentIcon: 'from-amber-500 to-orange-600',
    accentText: 'text-amber-300',
    accentBorder: 'hover:border-amber-400/40',
    chipHover: 'hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-white',
    items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Cloudflare', 'Sentry', 'Prometheus', 'Grafana'],
  },
];

const stackPrinciples = [
  { label: 'End-to-End Type Safety', detail: 'TypeScript + Prisma + Zod' },
  { label: 'Zero Vendor Lock-In', detail: 'Deploy on your AWS / Vercel' },
  { label: 'Automated CI/CD', detail: 'Preview builds on every PR' },
  { label: '100% Ownable Code', detail: 'Clean Git handoff & docs' },
];

// Curated featured projects for About page - 6 projects representing different domains
const ABOUT_FEATURED_IDS = [
  'kyra-enterprises',            // GST Billing & Inventory ERP
  'ambica-silver-house',         // E-commerce & Wholesale
  'pinnacle-grid-nfc',           // NFC / Digital Identity Technology
  'pinnacle-grid-connect',       // Digital Identity / SaaS Platform
  'pinnaclegrid-academy',        // Education Technology
  'sri-ganesh-residency',        // Hospitality
] as const;

const featuredProjects = portfolioProjects.filter(p => ABOUT_FEATURED_IDS.includes(p.id as typeof ABOUT_FEATURED_IDS[number]));

const techIconById: Record<string, typeof Code> = {
  frontend: LayoutDashboard,
  backend: Server,
  'data-cloud': Database,
  ai: BrainCircuit,
  devops: GitBranch,
};

export function AboutPage() {
  const [activeTech, setActiveTech] = useState<string>('all');
  const visibleTechCategories =
    activeTech === 'all'
      ? techCategories
      : techCategories.filter((c) => c.id === activeTech);

  return (
    <>
      {/* Hero — Our Story */}
      <section className="relative py-16 lg:py-24 xl:py-28 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="about-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-transparent to-purple-500/8 dark:from-indigo-500/4 dark:to-purple-500/4" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '80px 80px' }} aria-hidden="true" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="section-eyebrow inline-block text-brand-600 dark:text-brand-400 mb-4">
                About VaidexTech
              </span>
              <h1 id="about-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-neutral-900 dark:text-white mb-6">
                We Build Software That Simplifies Business.
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl mb-5">
                We design and ship custom CRMs, internal tools, storefronts, and workflow automation for teams that have outgrown spreadsheets and rigid SaaS subscriptions.
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-xl pl-4 border-l-2 border-brand-500/70 mb-10">
                <strong className="font-semibold text-neutral-800 dark:text-neutral-200">Why Vaidex?</strong>{' '}
                The name comes from <em>Vaidehi</em> — a quiet nod to our roots in the Mithila region, paired with practical, modern software engineering.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button size="lg" asChild className="gap-2 min-w-[200px]">
                  <Link href="/contact">
                    Start a Project
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="gap-2 min-w-[200px]">
                  <Link href="/solutions">View Our Solutions</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl shadow-black/10 dark:shadow-black/30">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative z-10 text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-xl shadow-brand-500/25">
                      <Code className="h-16 w-16 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">Digital Infrastructure</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto">
                      Scalable architecture, automated workflows, and production-ready systems built for growth.
                    </p>
                    <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                      <div className="p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-200 dark:border-neutral-800">
                        <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">TypeScript</div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">Type-Safe Code</div>
                      </div>
                      <div className="p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-200 dark:border-neutral-800">
                        <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">React 19</div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">Modern UI</div>
                      </div>
                      <div className="p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-200 dark:border-neutral-800">
                        <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">PostgreSQL</div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">Reliable Data</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Philosophy + Core Values */}
      <section className="py-16 lg:py-24 bg-white dark:bg-neutral-950" aria-labelledby="mission-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mb-12 lg:mb-16"
          >
            <h2 id="mission-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4">
              Building Technology With Purpose
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Our mission, vision, and philosophy guide every decision we make.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Left: Mission, Vision, Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="space-y-8 pr-4 lg:pr-8"
            >
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Target className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  Our Mission
                </h3>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {companyInfo.mission}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Eye className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  Our Vision
                </h3>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {companyInfo.vision}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  Our Philosophy
                </h3>
                <blockquote className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-medium italic border-l-4 border-brand-500 pl-6">
                  &ldquo;{companyInfo.philosophy}&rdquo;
                </blockquote>
              </div>
            </motion.div>

            {/* Right: Core Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5 text-brand-500" aria-hidden="true" />
                Core Values
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">The principles that guide how we work and what we build.</p>
              
              <div className="grid sm:grid-cols-2 gap-4" role="list">
                {companyInfo.values.map((value, index) => {
                  const IconComponent = valueIcons[value.title as keyof typeof valueIcons] || Code;
                  return (
                    <motion.article
                      key={value.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.06 }}
                      className="group p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                          <IconComponent className="h-5 w-5 text-white" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {value.title}
                          </h4>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Collaborate (replaces Leadership Team) */}
      <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="collaborate-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 id="collaborate-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4 justify-center">
              How We Collaborate
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Our operating model is designed for flexibility, transparency, and direct partnership.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: Users,
                title: 'Founder-Led Direction',
                desc: 'Every project is guided by experienced leadership who understand both technology and business strategy.',
              },
              {
                icon: Globe,
                title: 'Remote-First Development',
                desc: 'Distributed team collaboration with async-first communication, regular syncs, and transparent progress tracking.',
              },
              {
                icon: Layers,
                title: 'Flexible Team Coordination',
                desc: 'We scale the team to match project needs — from solo experts to full squads — without bureaucratic overhead.',
              },
              {
                icon: Share2,
                title: 'Direct Client Communication',
                desc: 'No account manager filter. You work directly with the engineers and designers building your product.',
              },
            ].map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.08 }}
                className="group p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                  <item.icon className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <DevelopmentTimeline />

      {/* Technology Expertise — Interactive Engineering Stack */}
      <section
        className="relative py-20 lg:py-28 bg-[#0B1120] text-white overflow-hidden"
        aria-labelledby="tech-heading"
      >
        {/* Subtle architectural grid & ambient glow */}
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
          <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="section-eyebrow inline-block text-brand-300 mb-3">
              Engineering Stack
            </span>
            <h2
              id="tech-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4"
            >
              Technology Expertise
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We pick tools we have shipped in production and can maintain cleanly — not whatever framework is trending this week.
            </p>
          </motion.div>

          {/* Interactive Layer Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setActiveTech('all')}
              className={cn(
                'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all',
                activeTech === 'all'
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'bg-white/[0.05] text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
              )}
            >
              All Layers
            </button>
            {techCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTech(cat.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all',
                  activeTech === cat.id
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                    : 'bg-white/[0.05] text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
                )}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>

          {/* Spacious Bento Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTech}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className={cn(
                'grid gap-5 lg:gap-6',
                activeTech === 'all'
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
                  : 'grid-cols-1 max-w-3xl mx-auto'
              )}
            >
              {visibleTechCategories.map((category, index) => {
                const IconComponent = techIconById[category.id] || Code;
                // First 2 cards span 3 cols (50/50 row), last 3 cards span 2 cols (33/33/33 row)
                const colSpan =
                  activeTech === 'all'
                    ? index < 2
                      ? 'lg:col-span-3'
                      : 'lg:col-span-2'
                    : '';

                return (
                  <article
                    key={category.id}
                    className={cn(
                      'group rounded-2xl p-6 sm:p-7 bg-white/[0.04] backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/[0.06] flex flex-col justify-between gap-6',
                      category.accentBorder,
                      colSpan
                    )}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={cn(
                              'w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-md shrink-0',
                              category.accentIcon
                            )}
                          >
                            <IconComponent className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                              {category.title}
                            </h3>
                            <p className={cn('text-xs font-mono', category.accentText)}>
                              {category.items.length} core technologies
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300/90 leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {category.items.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.05] border border-white/10 transition-all duration-200',
                            category.chipHover
                          )}
                        >
                          <span className={category.accentText}>
                            {techLogos[tech] || <Code className="h-3.5 w-3.5" />}
                          </span>
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Engineering Principles Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stackPrinciples.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3.5 flex flex-col gap-0.5"
              >
                <span className="text-sm font-semibold text-white">{item.label}</span>
                <span className="text-xs text-slate-400">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built Around Real Business Needs — Project Experience */}
      <section className="py-16 lg:py-24 bg-white dark:bg-neutral-950" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 id="experience-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4 justify-center">
              Built Around Real Business Needs
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Our work spans digital products, business automation, e-commerce and industry-specific software solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: 0.1 + index * 0.06 }}
                className="group"
              >
                <Card variant="interactive" padding="none" className="h-full overflow-hidden relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300">
                  <div className="aspect-video relative overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    {project.thumbnail && (
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} project`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                    
                    <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur text-xs font-semibold text-neutral-900 dark:text-white">
                        {project.category}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-white/20 backdrop-blur text-white hover:bg-white/30 transition-colors"
                          aria-label={`Visit ${project.title} live site`}
                        >
                          <Globe className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <Link
                      href={project.liveUrl || `#${project.id}`}
                      target={project.liveUrl ? '_blank' : undefined}
                      rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                      className="block"
                    >
                      <h3 className="font-semibold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </Link>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="px-2 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center"
          >
            <Button variant="outline" size="lg" asChild className="gap-2">
              <Link href="/portfolio">
                View All Projects
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-16 lg:py-24 bg-neutral-950 dark:bg-neutral-950 overflow-hidden" aria-labelledby="cta-heading">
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
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              Ready to Begin?
            </div>
            <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-5">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              We&apos;re selective about our partnerships — and we want to make sure we&apos;re the right fit for you. Let&apos;s start with a conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="gap-2 min-w-[220px] bg-brand-600 hover:bg-brand-700">
                <Link href="/contact">
                  Start a Conversation
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2 min-w-[220px] border-neutral-700 text-neutral-300 hover:border-brand-400 hover:text-brand-400">
                <Link href="/solutions">Explore Our Solutions</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}