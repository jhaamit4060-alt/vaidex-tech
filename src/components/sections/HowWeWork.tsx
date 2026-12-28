'use client';

import Image from 'next/image';
import { Search, Compass, Code2, ShieldCheck, Rocket } from 'lucide-react';

export interface ProcessStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  description: string;
  icon: typeof Search;
  deliverables: string[];
  image: string;
}

export const processStages: ProcessStage[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'DISCOVERY & SCOPE',
    summary: 'Map the workflow, bottlenecks, and exact deliverables before quoting.',
    description: 'We walk through your current process, spreadsheets, and tools on a scoping call. You get a written spec covering what is in scope, what is out of scope, milestones, and fixed pricing.',
    icon: Search,
    deliverables: ['Written Scope Spec', 'Technical Feasibility Notes', 'Fixed Milestone Schedule'],
    image: '/images/industry-consulting.jpg',
  },
  {
    id: 'strategy',
    step: '02',
    title: 'ARCHITECTURE & UI DESIGN',
    summary: 'Lock down the database schema, API routes, and screen layouts.',
    description: 'Before heavy coding starts, we design the core screens, relational schema, permissions model, and third-party API contracts so you can review and approve the structure early.',
    icon: Compass,
    deliverables: ['Clickable UI Layouts', 'Database Schema & ER Plan', 'API & Auth Contracts'],
    image: '/images/software-development.png',
  },
  {
    id: 'development',
    step: '03',
    title: 'BUILD & INTEGRATIONS',
    summary: 'Ship in weekly milestones with direct GitHub repo access.',
    description: 'We build using Next.js, TypeScript, and PostgreSQL/MongoDB. Every sprint ends with a live preview link so you can test real flows — payments, WhatsApp alerts, invoicing, and dashboards — as they are built.',
    icon: Code2,
    deliverables: ['Day-1 Git Repository Access', 'Payment & API Integrations', 'Weekly Staging Previews'],
    image: '/images/leadify-crm-dashboard.png',
  },
  {
    id: 'testing',
    step: '04',
    title: 'QA & PRODUCTION LAUNCH',
    summary: 'Test edge cases, tighten security, and deploy without downtime.',
    description: 'We verify mobile layouts, form validation, role permissions, error handling, and Core Web Vitals before pushing to production on your cloud account with SSL, backups, and monitoring enabled.',
    icon: ShieldCheck,
    deliverables: ['QA & Edge-Case Checklist', 'Performance & Security Pass', 'Live Cloud Deployment'],
    image: '/images/ai-automation-workflow.png',
  },
  {
    id: 'growth',
    step: '05',
    title: 'HANDOFF & WARRANTY',
    summary: 'Clean documentation, team walkthrough, and 90-day bug warranty.',
    description: 'You receive full source code ownership, env setup docs, and a walkthrough for your staff. For 90 days after launch, bug fixes are covered at no extra charge.',
    icon: Rocket,
    deliverables: ['Source Code & Setup Docs', '90-Day Bug-Fix Warranty', 'Optional Support Retainer'],
    image: '/images/kyra-enterprises-erp.jpg',
  },
];



export function HowWeWork() {
  return (
    <section
      className="bg-white dark:bg-neutral-950 pt-16 pb-0 md:pt-24 md:pb-20"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-5 grid gap-12 lg:gap-20 lg:grid-cols-[1fr_1.3fr]">
        {/* Sticky intro (pure CSS, unpins below lg) */}
        <div className="lg:sticky lg:top-[120px] self-start">
          <span className="inline-block mb-3 font-semibold text-[#22c1a6]">Our Process</span>
          <h2
            id="process-heading"
            className="text-[32px] md:text-[44px] leading-[1.15] font-bold mb-5 text-neutral-900 dark:text-white"
          >
            From First Call to Production-Grade Software
          </h2>
          <p className="max-w-[420px] text-gray-600 dark:text-neutral-400">
            Clear milestones, weekly staging builds, and direct access to the engineers writing your code.
          </p>
        </div>

        {/* Steps with vertical connector line */}
        <div className="relative flex flex-col">
          {processStages.map((stage, i) => (
            <div
              key={stage.id}
              className="relative grid grid-cols-[40px_1fr] md:grid-cols-[60px_1fr] gap-3 md:gap-8 pb-[50px] md:pb-20"
            >
              {i < processStages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute left-[30px] top-[72px] bottom-0 w-px bg-gray-300 dark:bg-neutral-700"
                />
              )}
              <span className="relative z-[2] flex h-10 w-10 md:h-[60px] md:w-[60px] items-center justify-center rounded-full bg-white dark:bg-neutral-950 text-[28px] md:text-[50px] font-bold text-blue-500">
                {stage.step}
              </span>
              <div className="pl-[18px] md:px-7">
                <h3 className="text-[26px] font-semibold leading-[1.8] mb-2 text-neutral-900 dark:text-white">
                  {stage.title}
                </h3>
                <p className="mb-4 leading-relaxed text-gray-600 dark:text-neutral-400">
                  {stage.summary} {stage.description}
                </p>
                <div className="relative h-[300px] w-full overflow-hidden rounded-xl">
                  <Image
                    src={stage.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
