'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Search, Compass, Code2, ShieldCheck, Rocket, ChevronRight, Check } from 'lucide-react';

export interface ProcessStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  description: string;
  icon: typeof Search;
  deliverables: string[];
}

export const processStages: ProcessStage[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'DISCOVERY & REQUIREMENTS',
    summary: 'Understand the client\'s business, objectives, challenges and requirements.',
    description: 'We immerse ourselves into your business model, customer touchpoints, and technical constraints. Through interactive scoping sessions, we extract core functional requirements and define quantifiable success metrics before engineering begins.',
    icon: Search,
    deliverables: ['Requirements Document', 'Technical Feasibility Audit', 'Scope & Milestone Schedule'],
  },
  {
    id: 'strategy',
    step: '02',
    title: 'STRATEGY & EXPERIENCE DESIGN',
    summary: 'Prepare the technical strategy, solution architecture, UI/UX design and project roadmap.',
    description: 'We translate operational requirements into elegant interactive designs and resilient system architecture. We prototype user journeys, structure relational databases, design API contracts, and establish technical guardrails.',
    icon: Compass,
    deliverables: ['Interactive UI/UX Prototypes', 'System & Database Architecture', 'API Contracts & Schema'],
  },
  {
    id: 'development',
    step: '03',
    title: 'DEVELOPMENT & INTEGRATION',
    summary: 'Develop the application, implement functionalities, integrate APIs and build business workflows.',
    description: 'Our senior engineers build the product in structured sprints using modern frameworks (Next.js, TypeScript, secure microservices). We implement core business workflows, payment gateways, CRM integrations, and automated notifications.',
    icon: Code2,
    deliverables: ['Production-Grade Codebase', 'API & Third-Party Integrations', 'Sprint Demo Releases'],
  },
  {
    id: 'testing',
    step: '04',
    title: 'TESTING & DEPLOYMENT',
    summary: 'Perform quality assurance, test functionality, optimize performance and deploy the application.',
    description: 'Every interface and endpoint undergoes rigorous automated and manual QA — testing cross-browser compatibility, security hardening, mobile responsiveness, and Core Web Vitals optimization before zero-downtime production deployment.',
    icon: ShieldCheck,
    deliverables: ['End-to-End QA Report', 'Performance & Security Audit', 'Zero-Downtime Deployment'],
  },
  {
    id: 'growth',
    step: '05',
    title: 'SUPPORT & GROWTH',
    summary: 'Provide maintenance, improvements, technical support and ongoing optimization.',
    description: 'Launch is just the starting point. We provide continuous monitoring, performance tuning, proactive security updates, and rapid feature iteration as your user base and business scale.',
    icon: Rocket,
    deliverables: ['SLA-Backed Technical Support', 'Performance Monitoring', 'Continuous Feature Roadmap'],
  },
];

export function HowWeWork() {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Automatically advance active stage on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const stageIndex = Math.min(
        Math.floor(latest * processStages.length),
        processStages.length - 1
      );
      if (stageIndex >= 0 && stageIndex < processStages.length) {
        setActiveStage(stageIndex);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const currentStage = processStages[activeStage];

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-32 bg-white dark:bg-neutral-950 relative overflow-hidden"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            Development Process
          </span>
          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight"
          >
            Your Pathway to <span className="gradient-text">Digital Success</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            From understanding your business needs to delivering scalable technology, we follow a clear and collaborative development process.
          </p>
        </motion.div>

        {/* Desktop Process Timeline (Horizontal) */}
        <div className="hidden lg:block mb-16">
          <div className="relative">
            {/* Connecting background line */}
            <div className="absolute top-1/2 left-[5%] right-[5%] -translate-y-1/2 h-1 bg-neutral-200 dark:bg-neutral-800 z-0" />
            
            {/* Animated Progress Line */}
            <motion.div
              className="absolute top-1/2 left-[5%] -translate-y-1/2 h-1 bg-gradient-to-r from-brand-600 to-brand-500 z-0 transition-all duration-500 ease-out"
              style={{
                width: `${(activeStage / (processStages.length - 1)) * 90}%`,
              }}
            />

            {/* 5 Stage Indicators */}
            <div className="relative z-10 flex justify-between items-center px-4">
              {processStages.map((stage, index) => {
                const isActive = activeStage === index;
                const isCompleted = activeStage > index;
                const IconComponent = stage.icon;

                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(index)}
                    onMouseEnter={() => setActiveStage(index)}
                    className="group flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-full cursor-pointer"
                    aria-label={`Phase ${stage.step}: ${stage.title}`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <div
                      className={cn(
                        'relative w-16 h-16 rounded-full flex items-center justify-center font-bold text-base transition-all duration-300',
                        isActive
                          ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30 scale-110 ring-4 ring-brand-100 dark:ring-brand-950/60'
                          : isCompleted
                          ? 'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border-2 border-brand-500'
                          : 'bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 border-2 border-neutral-200 dark:border-neutral-700 group-hover:border-neutral-400 dark:group-hover:border-neutral-500'
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
                      ) : (
                        <span>{stage.step}</span>
                      )}

                      {/* Traveling active pulse ring */}
                      {isActive && (
                        <span className="absolute -inset-1 rounded-full animate-ping bg-brand-500/20 pointer-events-none" />
                      )}
                    </div>

                    <span
                      className={cn(
                        'mt-4 text-xs font-semibold uppercase tracking-wider max-w-[140px] text-center transition-colors',
                        isActive
                          ? 'text-brand-600 dark:text-brand-400 font-bold'
                          : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200'
                      )}
                    >
                      {stage.title.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Process Timeline (Vertical) */}
        <div className="lg:hidden mb-12 space-y-4">
          <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide snap-x">
            {processStages.map((stage, index) => {
              const isActive = activeStage === index;
              const isCompleted = activeStage > index;

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(index)}
                  className={cn(
                    'flex-shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all snap-start',
                    isActive
                      ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/20'
                      : isCompleted
                      ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300 border-brand-300 dark:border-brand-800'
                      : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800'
                  )}
                >
                  <span className="w-5 h-5 rounded-full bg-white/20 dark:bg-black/20 flex items-center justify-center text-xs">
                    {isCompleted ? '✓' : stage.step}
                  </span>
                  <span>{stage.title.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detailed Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-3 gap-8 items-start relative z-10">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-bold tracking-wider">
                    PHASE {currentStage.step}
                  </span>
                  <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Step {activeStage + 1} of {processStages.length}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">
                  {currentStage.title}
                </h3>

                <p className="text-base sm:text-lg font-medium text-brand-600 dark:text-brand-400">
                  {currentStage.summary}
                </p>

                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm sm:text-base">
                  {currentStage.description}
                </p>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    disabled={activeStage === 0}
                    onClick={() => setActiveStage(prev => Math.max(0, prev - 1))}
                    className="px-4 py-2 text-sm font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    Previous Phase
                  </button>
                  <button
                    disabled={activeStage === processStages.length - 1}
                    onClick={() => setActiveStage(prev => Math.min(processStages.length - 1, prev + 1))}
                    className="px-4 py-2 text-sm font-medium rounded-xl bg-brand-600 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-brand-700 transition-colors flex items-center gap-1.5"
                  >
                    Next Phase
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Deliverables Column */}
              <div className="p-6 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80">
                <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 dark:text-white mb-4">
                  Key Deliverables
                </h4>
                <ul className="space-y-3" role="list">
                  {currentStage.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mt-0.5 text-xs font-bold">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
