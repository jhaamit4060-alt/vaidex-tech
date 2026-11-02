'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, FileText, Clock, ChevronDown } from 'lucide-react';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  sections: Array<{
    heading: string;
    content: string;
  }>;
  relatedLink?: {
    label: string;
    href: string;
  };
}

function parseContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let currentParagraph: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      elements.push(
        <p key={`p-${elements.length}`} className="mb-4 text-neutral-700 dark:text-neutral-300 leading-[1.7] text-sm lg:text-base">
          {currentParagraph.join(' ')}
        </p>
      );
      currentParagraph = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    
    if (!trimmed) {
      flushParagraph();
      continue;
    }

    if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*')) {
      flushParagraph();
      const items: string[] = [];
      items.push(trimmed.replace(/^[•\-\*]\s*/, ''));
      
      elements.push(
        <ul key={`ul-${elements.length}`} className="mb-4 space-y-2 ml-5 list-disc">
          {items.map((item, i) => (
            <li key={i} className="text-neutral-700 dark:text-neutral-300 leading-[1.7] text-sm lg:text-base">
              {item}
            </li>
          ))}
        </ul>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      flushParagraph();
      const items: string[] = [];
      items.push(trimmed.replace(/^\d+\.\s*/, ''));
      
      elements.push(
        <ol key={`ol-${elements.length}`} className="mb-4 space-y-2 ml-5 list-decimal">
          {items.map((item, i) => (
            <li key={i} className="text-neutral-700 dark:text-neutral-300 leading-[1.7] text-sm lg:text-base">
              {item}
            </li>
          ))}
        </ol>
      );
    } else {
      currentParagraph.push(trimmed);
    }
  }
  
  flushParagraph();
  return elements;
}

export function LegalPage({ title, lastUpdated, sections, relatedLink }: LegalPageProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [isMobileTOCOpen, setIsMobileTOCOpen] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setSectionRef = useCallback((index: number, el: HTMLElement | null) => {
    sectionRefs.current[index] = el;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      {
        rootMargin: '-100px 0px -66% 0px',
        threshold: 0.1,
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observerRef.current?.observe(ref);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [sections.length]);

  const scrollToSection = useCallback((index: number) => {
    const target = document.getElementById(`section-${index}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(index);
    }
    setIsMobileTOCOpen(false);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800" aria-labelledby="legal-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-purple-500/5 dark:from-indigo-500/3 dark:to-purple-500/3" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Legal
            </span>
            <h1 id="legal-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-neutral-900 dark:text-white mb-5">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 max-w-2xl mx-auto">
              {title === 'Privacy Policy'
                ? 'Learn how we collect, use, protect and manage your personal information.'
                : 'Understand the terms and conditions governing your use of our website and services.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Last updated: {lastUpdated}
              </span>
              <span className="flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Version 1.0
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-10 lg:py-16 bg-white dark:bg-neutral-950" aria-label={`${title} content`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          
          {/* Mobile Table of Contents - only on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="lg:hidden mb-6"
          >
            <details className="group" open={isMobileTOCOpen} onToggle={() => setIsMobileTOCOpen(!isMobileTOCOpen)}>
              <summary className="flex items-center justify-between px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 cursor-pointer list-none">
                <span className="font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  On this page
                </span>
                <ChevronDown className="h-5 w-5 text-neutral-500 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="mt-3 space-y-1 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 animate-in">
                <ul className="space-y-1" role="list">
                  {sections.map((section, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                          activeSection === index
                            ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30 font-medium'
                            : 'text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30'
                        )}
                        onClick={() => scrollToSection(index)}
                      >
                        {section.heading}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </motion.div>

          {/* Desktop: Two-column layout | Mobile: Single column */}
          <div className="hidden lg:grid lg:grid-cols-[240px_1fr] lg:gap-12">
            {/* Desktop Sidebar - Table of Contents */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="lg:sticky lg:top-28 lg:self-start lg:z-20"
              aria-label="Table of contents"
            >
              <Card variant="outlined" padding="lg" className="bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-neutral-200 dark:border-neutral-800 sticky top-28 z-20 max-h-[calc(100vh-9rem)] overflow-y-auto">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-5 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  On this page
                </h3>
                <ul className="space-y-1" role="list">
                  {sections.map((section, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        className={cn(
                          'w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                          activeSection === index
                            ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30 font-medium'
                            : 'text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30'
                        )}
                        onClick={() => scrollToSection(index)}
                      >
                        {section.heading}
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.nav>

            {/* Desktop Main Content */}
            <div className="space-y-8 lg:space-y-10">
              {sections.map((section, index) => (
                <motion.article
                  key={index}
                  ref={(el) => setSectionRef(index, el)}
                  id={`section-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.03 }}
                  className="scroll-margin-top-28"
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-[1.7] text-sm lg:text-base">
                    {parseContent(section.content)}
                  </div>
                </motion.article>
              ))}

              {/* Bottom Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: 0.3 }}
                className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800"
              >
                <div className="space-y-5">
                  <div>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-3">
                      {title === 'Privacy Policy' ? 'Need clarification on our privacy practices?' : 'Have questions about these terms?'}
                    </p>
                    <Button variant="outline" size="lg" asChild className="gap-2">
                      <Link href="/contact">
                        Contact Us
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>

                  {relatedLink && (
                    <div className="pt-5 border-t border-neutral-200 dark:border-neutral-800">
                      <p className="text-neutral-600 dark:text-neutral-400 mb-3">Related Documents</p>
                      <div className="flex flex-wrap gap-3">
                        <Button variant="ghost" size="sm" asChild className="gap-1.5">
                          <Link href={relatedLink.href}>
                            {relatedLink.label}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" asChild className="gap-1.5">
                          <Link href="/">
                            Return to Home
                          </Link>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Mobile Main Content - separate from desktop grid */}
          <div className="lg:hidden space-y-7">
            {sections.map((section, index) => (
              <motion.article
                key={index}
                ref={(el) => setSectionRef(index, el)}
                id={`section-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.03 }}
                className="scroll-margin-top-28"
              >
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  {section.heading}
                </h2>
                <div className="space-y-3 text-neutral-700 dark:text-neutral-300 leading-[1.7] text-sm">
                  {parseContent(section.content)}
                </div>
              </motion.article>
            ))}

            {/* Bottom Navigation - Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.3 }}
              className="mt-10 pt-6 border-t border-neutral-200 dark:border-neutral-800"
            >
              <div className="space-y-4">
                <div>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-3">
                    {title === 'Privacy Policy' ? 'Need clarification on our privacy practices?' : 'Have questions about these terms?'}
                  </p>
                  <Button variant="outline" size="lg" asChild className="gap-2 w-full sm:w-auto">
                    <Link href="/contact">
                      Contact Us
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>

                {relatedLink && (
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <p className="text-neutral-600 dark:text-neutral-400 mb-3">Related Documents</p>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="ghost" size="sm" asChild className="gap-1.5">
                        <Link href={relatedLink.href}>
                          {relatedLink.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm" asChild className="gap-1.5">
                        <Link href="/">
                          Return to Home
                        </Link>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}