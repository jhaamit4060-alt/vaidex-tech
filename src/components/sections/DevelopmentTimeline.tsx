'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LayoutDashboard, Smartphone, Cpu, TestTube2, Rocket } from 'lucide-react';
import { developmentApproach } from '@/data/company';

const phaseIcons = {
  0: LayoutDashboard,
  1: Smartphone,
  2: Cpu,
  3: TestTube2,
  4: Rocket,
};

const stages = developmentApproach.slice(0, 5);

interface StageProps {
  index: number;
  phase: typeof stages[0];
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

function StageNode({ index, phase, isActive, isCompleted, onClick }: StageProps) {
  const IconComponent = phaseIcons[index as keyof typeof phaseIcons] || LayoutDashboard;
  
  return (
    <motion.article
      className="relative text-center group"
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Number indicator */}
      <motion.div
        className="mx-auto mb-4 relative z-10"
        animate={{
          scale: isActive ? 1.1 : isCompleted ? 1 : 1,
          boxShadow: isActive 
            ? '0 0 30px 5px rgba(79, 70, 229, 0.6), 0 0 60px 10px rgba(79, 70, 229, 0.3)'
            : isCompleted
            ? '0 0 20px 3px rgba(79, 70, 229, 0.4)'
            : 'none',
        }}
        transition={{ duration: 300, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div 
          className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 border-2 flex items-center justify-center text-xl font-bold mx-auto"
          style={{ 
            borderColor: isActive || isCompleted ? '#4f46e5' : 'rgb(229 231 235)',
            color: '#4f46e5',
            backgroundColor: isCompleted ? '#4f46e5' : 'white',
          }}
        >
          {isCompleted ? (
            <motion.svg
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 200, duration: 300 }}
            >
              <path d="M20 6L9 17l-5-5" />
            </motion.svg>
          ) : (
            <span>{index + 1}</span>
          )}
        </div>
      </motion.div>

      {/* Icon */}
      <motion.div
        className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}
        animate={{
          boxShadow: isActive 
            ? '0 0 30px 5px rgba(79, 70, 229, 0.6)'
            : isCompleted
            ? '0 0 20px 3px rgba(79, 70, 229, 0.4)'
            : 'none',
          scale: isActive ? 1.05 : 1,
        }}
        transition={{ duration: 300, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <IconComponent className="h-6 w-6 text-white" aria-hidden="true" />
      </motion.div>

      <motion.h3
        className="text-lg font-semibold text-neutral-900 dark:text-white mb-2"
        animate={{ color: isActive || isCompleted ? '#4f46e5' : 'inherit' }}
        transition={{ duration: 300 }}
      >
        {phase.title}
      </motion.h3>
      <motion.p
        className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 leading-relaxed"
        animate={{ opacity: isActive || isCompleted ? 1 : 0.7 }}
        transition={{ duration: 300 }}
      >
        {phase.description}
      </motion.p>

      <div className="flex flex-wrap justify-center gap-1.5">
        {phase.activities.slice(0, 3).map((activity, ai) => (
          <motion.span
            key={ai}
            className="px-2.5 py-1 rounded-lg text-xs font-medium"
            style={{ 
              background: isCompleted ? '#4f46e5' : '#4f46e515', 
              color: isCompleted ? 'white' : '#4f46e5',
              borderColor: isCompleted ? '#4f46e5' : 'transparent',
              borderWidth: isCompleted ? 1 : 0,
              borderStyle: 'solid',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 400 + ai * 80, duration: 300 }}
          >
            {activity}
          </motion.span>
        ))}
      </div>
    </motion.article>
  );
}

interface ConnectorProps {
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  progress: number;
  reducedMotion: boolean;
}

function SemicircularConnector({ 
  index, 
  isActive, 
  isCompleted, 
  progress, 
  reducedMotion
}: ConnectorProps) {
  const active = Boolean(isActive);
  const completed = Boolean(isCompleted);
  const pathRef = useRef<SVGPathElement>(null);
  const pathLength = useRef(0);
  const pathProgress = useRef(progress);
  const [mounted, setMounted] = useState(false);
  
  // Update pathProgress ref when props change
  useEffect(() => {
    pathProgress.current = completed ? 1 : (active ? progress : 0);
  }, [active, completed, progress]);
  
  // Calculate path length on mount
  useEffect(() => {
    if (pathRef.current) {
      pathLength.current = pathRef.current.getTotalLength();
      setMounted(true);
    }
  }, []);

  if (reducedMotion || !mounted) {
    return (
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
        <path
          ref={pathRef}
          d="M 10,70 Q 100,10 190,70"
          stroke={completed ? 'url(#connector-gradient)' : '#e5e7eb'}
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 6"
          style={{ 
            opacity: active || completed ? 1 : 0.4,
          }}
        />
        <defs>
          <linearGradient id="connector-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`connector-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`signal-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#a5b4fc" />
        </linearGradient>
        <filter id={`glow-${index}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Background dotted path */}
      <path
        ref={pathRef}
        d="M 10,70 Q 100,10 190,70"
        stroke="#e5e7eb"
        strokeWidth="2"
        fill="none"
        strokeDasharray="6 6"
        opacity={active || completed ? 1 : 0.3}
      />
      
      {/* Animated progress path */}
      <motion.path
        d="M 10,70 Q 100,10 190,70"
        stroke="url(#connector-gradient)"
        strokeWidth="2.5"
        fill="none"
        style={{
          strokeDasharray: pathLength.current || 350,
          strokeDashoffset: pathLength.current - (pathLength.current * pathProgress.current),
          opacity: active || completed ? 1 : 0,
        }}
        animate={{ 
          pathLength: completed ? 1 : (active ? progress : 0) 
        }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
      
      {/* Signal particle */}
      {!completed && active && (
        <motion.circle
          r="5"
          fill="url(#signal-gradient)"
          filter="url(#glow)"
          animate={{
            pathLength: [0, progress],
          }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <animateMotion
            path="M 10,70 Q 100,10 190,70"
            dur="1.2s"
            begin="0s"
            fill="freeze"
            calcMode="spline"
            keyTimes="0; 1"
            keySplines="0.25 0.46 0.45 0.94"
          />
        </motion.circle>
      )}
      
      <defs>
        <linearGradient id="connector-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="signal-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#a5b4fc" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

export function DevelopmentTimeline() {
  const [activeStage, setActiveStage] = useState(0);
  const [completedStages, setCompletedStages] = useState<Set<number>>(new Set([0]));
  const [animationProgress, setAnimationProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  
  const stagesToShow = stages;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sequential animation sequence
  useEffect(() => {
    if (!mounted || hasAnimated || reducedMotion) {
      if (reducedMotion && mounted) {
        setCompletedStages(new Set([0, 1, 2, 3, 4]));
        setActiveStage(4);
      }
      return;
    }

    const runSequence = async () => {
      setHasAnimated(true);
      
      // Already at stage 0 (completed)
      
      for (let i = 1; i < stagesToShow.length; i++) {
        // Start signal animation from previous stage to current
        setActiveStage(i - 1);
        setAnimationProgress(0);
        
        // Animate progress along connector
        await new Promise<void>(resolve => {
          const startTime = Date.now();
          const duration = 1200;
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            setAnimationProgress(progress);
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              resolve();
            }
          };
          requestAnimationFrame(animate);
        });
        
        // Activate next stage
        setCompletedStages(prev => new Set([...prev, i]));
        setActiveStage(i);
        
        // Pause before next stage
        await new Promise(resolve => setTimeout(resolve, 400));
      }
      
      setActiveStage(stagesToShow.length - 1);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated && mounted) {
          runSequence();
        }
      },
      { threshold: 0.3, rootMargin: '-100px' }
    );

    const section = document.getElementById('development-approach');
    if (section) observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated, reducedMotion, mounted]);

  const handleStageClick = (index: number) => {
    if (index <= Math.max(...completedStages)) {
      setActiveStage(index);
    }
  };

  return (
    <section 
      id="development-approach"
      className="py-16 lg:py-24 bg-white dark:bg-neutral-950" 
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 id="approach-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-4 justify-center">
            Our Development Approach
            <span className="h-1 w-24 bg-brand-600 rounded-full" />
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A proven five-stage process that ensures clarity, quality, and on-time delivery.
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline with Semicircular Connectors */}
        <div className="hidden lg:block relative">
          <div className="relative" style={{ paddingTop: '120px', paddingBottom: '40px' }}>
            {/* Connectors and Nodes Grid */}
            <div className="relative">
              <div className="grid grid-cols-5 gap-4 relative">
                {stagesToShow.map((phase, index) => {
                  const isCompleted = completedStages.has(index);
                  const isActive = activeStage === index && !isCompleted;
                  
                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                      className="relative"
                      style={{ position: 'relative', zIndex: index === 4 ? 10 : 5 - index }}
                    >
                      {/* Connector to next stage (except last) */}
                      {index < stagesToShow.length - 1 && (
                        <div className="absolute top-0 left-1/2 right-0 w-[calc(50%+1rem)] h-[120px] pointer-events-none" style={{ zIndex: 1 }}>
                          <SemicircularConnector
                            index={index}
                            isActive={isActive}
                            isCompleted={isCompleted}
                            progress={animationProgress}
                            reducedMotion={reducedMotion}
                          />
                        </div>
                      )}
                      
                      {/* Stage Node */}
                      <StageNode
                        index={index}
                        phase={phase}
                        isActive={isActive}
                        isCompleted={isCompleted}
                        onClick={() => handleStageClick(index)}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet: Vertical Timeline */}
        <div className="lg:hidden space-y-10">
          {stagesToShow.map((phase, index) => {
            const isCompleted = completedStages.has(index);
            const isActive = activeStage === index && !isCompleted;
            
            return (
              <motion.article
                key={phase.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.08 }}
                className="relative"
              >
                {/* Connector from previous (except first) */}
                {index > 0 && (
                  <div className="absolute left-14 top-[-40px] w-28 h-40 pointer-events-none -z-10">
                    <SemicircularConnector
                      index={index - 1}
                      isActive={isActive}
                      isCompleted={isCompleted}
                      progress={animationProgress}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                )}
                
                <div className="flex gap-4 pl-14">
                  <StageNode
                    index={index}
                    phase={phase}
                    isActive={isActive}
                    isCompleted={isCompleted}
                    onClick={() => handleStageClick(index)}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}