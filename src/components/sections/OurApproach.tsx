'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { developmentApproach } from '@/data/company';
import { Card } from '@/components/ui/Card';
import { CheckCircle, ArrowRight, Target, Lightbulb, Code, Rocket, Shield, Layers, Search, Hammer, CheckCircle2, Infinity } from 'lucide-react';

const phaseIcons = {
  1: Search,
  2: Lightbulb,
  3: Code,
  4: Shield,
  5: Rocket,
  6: Infinity,
};

const phaseColors = [
  'from-indigo-500 to-indigo-600',
  'from-blue-500 to-blue-600',
  'from-purple-500 to-purple-600',
  'from-emerald-500 to-emerald-600',
  'from-amber-500 to-amber-600',
  'from-rose-500 to-rose-600',
];

const phaseDescriptions = {
  1: 'We immerse ourselves in your business — understanding goals, users, constraints, and success metrics before writing a single line of code.',
  2: 'System architecture, data models, API contracts, and UI/UX design — reviewed and approved collaboratively with your stakeholders.',
  3: 'Two-week sprints with working software delivered every cycle. Continuous integration, automated testing, and regular demos.',
  4: 'Comprehensive testing across functionality, performance, security, accessibility, and cross-browser/device compatibility.',
  5: 'Zero-downtime deployment with rollback capability, monitoring, alerting, and on-call support during the critical launch window.',
  6: 'Post-launch support, performance optimization, feature iteration, and strategic technology advisory as your business grows.',
};

export function OurApproach() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-neutral-950 relative overflow-hidden" aria-labelledby="approach-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-500/20 to-transparent -translate-x-1/2" />
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-brand-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
            How We Work
          </span>
          <h2 id="approach-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
            A Proven Process for <span className="gradient-text">Predictable Delivery</span>
          </h2>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We don&apos;t improvise. Our six-phase approach ensures clarity, quality, and on-time delivery — every single time.
          </p>
        </motion.div>

        {/* Phases */}
        <div className="space-y-8 lg:space-y-12">
          {developmentApproach.map((phase, index) => {
            const phaseNum = index + 1;
            const PhaseIcon = phaseIcons[phaseNum as keyof typeof phaseIcons] || Code;
            const phaseColor = phaseColors[index];
            const isEven = index % 2 === 0;

            return (
              <motion.article
                key={phase.phase}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.12, ease: 'easeOut' }}
                className="relative"
              >
                {/* Connecting line between phases (except last) */}
                {index < developmentApproach.length - 1 && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 w-px h-8 lg:h-12 bg-gradient-to-b from-brand-500/30 to-transparent" aria-hidden="true" />
                )}

                <div className={cn(
                  'relative flex flex-col lg:flex-row gap-8 lg:gap-12 items-center',
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                )}>
                  {/* Phase Number & Icon Column */}
                  <div className={cn(
                    'relative flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 rounded-3xl flex items-center justify-center z-20 mx-auto lg:mx-0',
                    isEven ? 'lg:mr-4' : 'lg:ml-4'
                  )}>
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-3xl blur-xl opacity-30" style={{ background: `linear-gradient(135deg, ${phaseColor})` }} aria-hidden="true" />
                    
                    <div className="relative z-10 flex items-center justify-center w-full h-full" style={{ background: `linear-gradient(135deg, ${phaseColor})` }}>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-2xl lg:text-3xl font-bold text-white">{phaseNum}</span>
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                          <PhaseIcon className="h-6 w-6 lg:h-7 lg:w-7 text-white" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Pulse ring animation */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-white/30 animate-ping opacity-50" style={{ borderColor: phaseColor.split(' ')[0].replace('from-', '') }} aria-hidden="true" />
                  </div>

                  {/* Content Column */}
                  <div className={cn(
                    'flex-1 lg:w-1/2',
                    isEven ? 'lg:pr-8 text-left' : 'lg:pl-8 text-right'
                  )}>
                    <Card variant="elevated" padding="lg" className="h-full relative overflow-hidden group">
                      {/* Gradient border top */}
                      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${phaseColor})` }} aria-hidden="true" />
                      
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                      
                      <div className="relative z-10 space-y-5">
                        {/* Phase Title */}
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: phaseColor.split(' ')[0].replace('from-', 'text-') }}>
                            Phase {phaseNum}
                          </span>
                          <div className="w-12 h-px" style={{ background: `linear-gradient(90deg, ${phaseColor})` }} />
                        </div>
                        
                        <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">
                          {phase.title}
                        </h3>
                        
                        {/* Custom description */}
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          {phaseDescriptions[phaseNum as keyof typeof phaseDescriptions] || phase.description}
                        </p>
                        
                        {/* Activities with icons */}
                        <ul className="space-y-3" role="list">
                          {phase.activities.map((activity, ai) => (
                            <motion.li
                              key={ai}
                              initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.2 + ai * 0.08, duration: 0.5 }}
                              className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 hover:bg-brand-50/50 dark:hover:bg-brand-950/20 transition-all duration-300 group/item"
                            >
                              <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${phaseColor})` }}>
                                <CheckCircle2 className="h-5 w-5 text-white" aria-hidden="true" />
                              </div>
                              <span className="text-neutral-700 dark:text-neutral-300 font-medium group-hover/item:text-brand-600 dark:group-hover/item:text-brand-400 transition-colors">
                                {activity}
                              </span>
                            </motion.li>
                          ))}
                        </ul>

                        {/* Deliverables tag */}
                        <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-2">
                          {phase.activities.slice(0, 3).map((activity, ai) => (
                            <span
                              key={ai}
                              className="px-3 py-1.5 rounded-full text-xs font-medium"
                              style={{ 
                                background: `linear-gradient(135deg, ${phaseColor})`,
                                color: 'white'
                              }}
                            >
                              {activity.split(' ').slice(0, 2).join(' ')}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 lg:mt-28 relative"
        >
          <div className="relative rounded-4xl p-8 lg:p-16 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MzY2ZjEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBIMlY0SDZ2Mmg0djRoMlY2aDZWNGg2VjRINnptMC0zMFYwSDZ2NEg2VjJoNHY0aDJWNmg2VjRINnptMC0zMFYwSDZ2NEg2VjJoNHY0aDJWNmg2VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')]" aria-hidden="true" />
            
            {/* Glow orbs */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl -translate-x-1/2" aria-hidden="true" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2" aria-hidden="true" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
                What Happens <span className="gradient-text">After Launch?</span>
              </h3>
              <p className="text-lg text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Our partnership doesn&apos;t end at deployment. We provide ongoing support, performance monitoring, and strategic guidance as your business evolves.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="/contact" 
                  className="group px-8 py-4 bg-white text-neutral-900 font-semibold rounded-xl hover:bg-brand-50 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-3"
                >
                  Discuss Ongoing Partnership
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a 
                  href="/about" 
                  className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur flex items-center gap-3"
                >
                  Learn More About Us
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}