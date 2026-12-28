'use client';

import Image from 'next/image';
import { developmentApproach } from '@/data/company';

const stageImages = [
  '/images/industry-consulting.jpg',
  '/images/software-development.png',
  '/images/leadify-crm-dashboard.png',
  '/images/ai-automation-workflow.png',
  '/images/kyra-enterprises-erp.jpg',
];

const stages = developmentApproach.slice(0, 5).map((stage, index) => ({
  ...stage,
  step: String(index + 1).padStart(2, '0'),
  image: stageImages[index] ?? '/images/software-development.png',
}));

export function DevelopmentTimeline() {
  return (
    <section
      id="development-approach"
      className="bg-white dark:bg-neutral-950 pt-16 pb-0 md:pt-24 md:pb-20"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-7xl px-5 grid gap-12 lg:gap-20 lg:grid-cols-[1fr_1.3fr]">
        {/* Sticky intro (pure CSS, unpins below lg) */}
        <div className="lg:sticky lg:top-[120px] self-start">
          <span className="inline-block mb-3 font-semibold text-[#22c1a6]">Our Process</span>
          <h2
            id="approach-heading"
            className="text-[32px] md:text-[44px] leading-[1.15] font-bold mb-5 text-neutral-900 dark:text-white"
          >
            Our Development Approach
          </h2>
          <p className="max-w-[420px] text-gray-600 dark:text-neutral-400">
            A proven five-stage process that ensures clarity, quality, and on-time delivery.
          </p>
        </div>

        {/* Steps with vertical connector line */}
        <div className="relative flex flex-col">
          {stages.map((stage, i) => (
            <div
              key={stage.phase}
              className="relative grid grid-cols-[40px_1fr] md:grid-cols-[60px_1fr] gap-3 md:gap-8 pb-[50px] md:pb-20"
            >
              {i < stages.length - 1 && (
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
                  {stage.description}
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
