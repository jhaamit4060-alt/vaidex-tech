'use client';

import { motion } from 'framer-motion';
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
    title: 'Frontend Development',
    items: ['Next.js 14+', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Three Fiber', 'Storybook'],
  },
  {
    title: 'Backend Development',
    items: ['Node.js', 'PostgreSQL', 'Prisma ORM', 'tRPC', 'GraphQL', 'REST APIs', 'Redis', 'RabbitMQ'],
  },
  {
    title: 'Database & Cloud',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'ClickHouse', 'Vector DBs', 'Vercel', 'AWS', 'Docker', 'Kubernetes'],
  },
  {
    title: 'AI & Automation',
    items: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'LangGraph', 'RAG Pipelines', 'Fine-tuning', 'Embeddings'],
  },
  {
    title: 'Tools & Integrations',
    items: ['GitHub Actions', 'Vercel', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Sentry', 'Git', 'Cloudflare'],
  },
];

// Curated featured projects for About page - 6 projects representing different domains
const ABOUT_FEATURED_IDS = [
  'dental-healthcare',           // Healthcare
  'sri-ganesh-residency',        // Hospitality
  'ambica-silver-house',         // E-commerce
  'pinnacle-grid-nfc',           // NFC / Digital Identity Technology
  'pinnacle-grid-connect',       // Digital Identity / SaaS Platform
  'pinnaclegrid-academy',        // Education Technology
] as const;

const featuredProjects = portfolioProjects.filter(p => ABOUT_FEATURED_IDS.includes(p.id as typeof ABOUT_FEATURED_IDS[number]));

export function AboutPage() {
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-6">
                About Us
              </span>
              <h1 id="about-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white mb-6">
                We Build Technology That
                <br />
                <span className="gradient-text">Simplifies Business</span>
              </h1>
              <p className="text-lg sm:text-xl lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl mb-10">
                We design and build intelligent software, business automation systems and digital experiences that help ambitious businesses simplify operations and accelerate growth.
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
                        <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">React 18</div>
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

      {/* Technology Expertise — Major Redesign */}
      <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="tech-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 id="tech-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4 justify-center">
              Technology Expertise
              <span className="h-1 w-24 bg-brand-600 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              We choose the right tools for the job — not the trend of the moment. Our stack is battle-tested and production-proven.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6">
            {techCategories.map((category, index) => {
              const IconComponent = techCategoryIcons[category.title as keyof typeof techCategoryIcons] || Code;
              return (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: 0.1 + index * 0.06 }}
                >
                  <Card variant="outlined" padding="lg" className="h-full group bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                        <IconComponent className="h-5 w-5 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="font-semibold text-neutral-900 dark:text-white text-base">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map(tech => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 group-hover:scale-105"
                          style={{
                            background: '#4f46e510',
                            color: '#4f46e5',
                            border: '1px solid #4f46e530',
                          }}
                        >
                          {techLogos[tech] || <Code className="h-4 w-4" />}
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.article>
              );
            })}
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