'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { companyInfo, teamMembers, developmentApproach, technologyExpertise } from '@/data/company';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ArrowRight, CheckCircle } from 'lucide-react';

const valueIcons: Record<string, string> = {
  'Engineering Excellence': 'code',
  'Business First': 'target',
  'Radical Transparency': 'eye',
  'Long-Term Partnership': 'handshake',
  'Continuous Learning': 'book-open',
  'Pragmatic Innovation': 'lightbulb',
};

const techCategories = [
  { title: 'Frontend', icon: 'code', items: technologyExpertise.frontend },
  { title: 'Backend', icon: 'server', items: technologyExpertise.backend },
  { title: 'Databases', icon: 'database', items: technologyExpertise.databases },
  { title: 'Infrastructure', icon: 'cloud', items: technologyExpertise.infrastructure },
  { title: 'AI & ML', icon: 'zap', items: technologyExpertise.ai },
  { title: 'Testing & Quality', icon: 'shield', items: technologyExpertise.testing },
];

export function AboutPage() {
  return (
    <>
      <section className="relative py-24 lg:py-36 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="about-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              About Us
            </span>
            <h1 id="about-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
              We Build Technology That <br />
              <span className="gradient-text">Simplifies Business</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl mb-8">
              {companyInfo.description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2">
                <Link href="/solutions">View Our Solutions</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-950" aria-labelledby="mission-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <h2 id="mission-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                {companyInfo.mission}
              </p>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                {companyInfo.vision}
              </p>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">Our Philosophy</h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-medium">
                &ldquo;{companyInfo.philosophy}&rdquo;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                Core Values
              </h2>
              <div className="space-y-6">
                {companyInfo.values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex gap-4 p-5 bg-neutral-50 dark:bg-neutral-900 rounded-2xl"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center">
                      <Icon name={valueIcons[value.title]} className="h-6 w-6 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">{value.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-400 text-sm">{value.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Experienced technologists and business leaders who have built and scaled products globally.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="outlined" padding="lg" className="text-center h-full">
                  <div className="w-24 h-24 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mx-auto mb-5 text-brand-600 dark:text-brand-400 font-bold text-3xl">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-1">{member.name}</h3>
                  <p className="text-brand-600 dark:text-brand-400 font-medium mb-4">{member.role}</p>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{member.bio}</p>
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-brand-600 dark:text-brand-400 hover:underline mt-4">
                      LinkedIn
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-950" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <h2 id="approach-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Our Development Approach
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              A proven six-phase process that ensures clarity, quality, and on-time delivery.
            </p>
          </motion.div>

          <div className="space-y-8">
            {developmentApproach.map((phase, index) => (
              <motion.article
                key={phase.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.08 }}
              >
                <Card variant="interactive" padding="lg">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-bold text-2xl">
                      {phase.phase}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">{phase.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-400 mb-4">{phase.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {phase.activities.map((activity, ai) => (
                          <span key={ai} className="px-3 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium">
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="tech-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <h2 id="tech-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Technology Expertise
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              We choose the right tool for the job — not the trendiest. Our stack is battle-tested and production-proven.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((category, index) => (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.08 }}
              >
                <Card variant="outlined" padding="lg" className="h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center">
                      <Icon name={category.icon} className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map(tech => (
                      <span key={tech} className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-600 dark:text-neutral-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-neutral-900 dark:bg-neutral-950 relative overflow-hidden" aria-labelledby="work-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/10 via-transparent to-purple-600/10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 id="work-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
              We&apos;re selective about our partnerships — and we want to make sure we&apos;re the right fit for you. Let&apos;s start with a conversation.
            </p>
            <Button size="lg" asChild className="gap-2">
              <Link href="/contact">
                Start a Conversation
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}