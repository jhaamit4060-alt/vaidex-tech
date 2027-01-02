'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn } from '@/lib/utils';

const QUICK_TOPICS = [
  {
    label: 'Website / E-commerce',
    message: 'Hi VaidexTech team! I would like to discuss a Website / E-commerce project and get a quote.',
  },
  {
    label: 'Custom CRM / ERP',
    message: 'Hi VaidexTech team! I am interested in a Custom CRM / GST ERP solution for my business.',
  },
  {
    label: 'AI & WhatsApp Automation',
    message: 'Hi VaidexTech team! I want to explore AI & WhatsApp Business automation for our workflows.',
  },
  {
    label: 'SaaS / Custom App',
    message: 'Hi VaidexTech team! I have a SaaS / custom software idea and would like to book a discovery call.',
  },
] as const;

function getWhatsAppUrl(message: string) {
  const digitsOnly = siteConfig.whatsapp.replace(/[^\d]/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppSupportWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on Escape or outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Keep admin routes clean
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      customMessage.trim() ||
      'Hi VaidexTech team! I visited your website and would like to connect with your team.';
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setCustomMessage('');
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-support-panel"
            role="dialog"
            aria-label="WhatsApp Direct Support"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-[330px] sm:w-[360px] overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl shadow-black/20"
          >
            {/* Header */}
            <div className="bg-[#0B1120] px-4 py-3.5 text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <WhatsAppIcon className="h-9 w-9" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0B1120]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">VaidexTech Team</p>
                  <p className="text-[11px] text-emerald-400 font-medium mt-0.5">
                    Online • Direct WhatsApp Support
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close WhatsApp support chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3.5 bg-neutral-50/70 dark:bg-neutral-950/60">
              <div className="rounded-xl rounded-tl-sm bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 p-3 text-xs sm:text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed shadow-xs">
                <p className="font-semibold text-neutral-900 dark:text-white mb-1">
                  Hi there! How can we help?
                </p>
                <p>
                  Tap a quick topic below or write your message to chat directly with our engineering team on WhatsApp.
                </p>
              </div>

              {/* Quick Topic Chips */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Quick Start Topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => (
                    <a
                      key={topic.label}
                      href={getWhatsAppUrl(topic.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                    >
                      <MessageCircle className="h-3 w-3 text-emerald-500 shrink-0" aria-hidden="true" />
                      {topic.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Input */}
            <form
              onSubmit={handleSendCustom}
              className="p-3 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Type your message..."
                aria-label="Type your WhatsApp message"
                className="flex-1 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 px-3 py-2 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-3.5 py-2 text-xs sm:text-sm shadow-sm transition-colors shrink-0 cursor-pointer"
                aria-label="Send message on WhatsApp"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chat</span>
              </button>
            </form>

            <div className="px-4 py-1.5 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-[10px] text-neutral-500 dark:text-neutral-400">
              <span>{siteConfig.workingHours}</span>
              <span>{siteConfig.whatsapp}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={isOpen}
        aria-controls="whatsapp-support-panel"
        aria-label={isOpen ? 'Close WhatsApp support' : 'Chat with VaidexTech on WhatsApp'}
        className={cn(
          'group relative inline-flex items-center gap-2.5 rounded-full pl-2.5 pr-4 py-2 shadow-xl shadow-emerald-600/25 border transition-all cursor-pointer',
          isOpen
            ? 'bg-[#0B1120] border-white/15 text-white'
            : 'bg-[#25D366] hover:bg-[#1ebe5d] border-emerald-400/40 text-white'
        )}
      >
        {/* Subtle online ping ring when closed */}
        {!isOpen && (
          <span
            className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5"
            aria-hidden="true"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white ring-2 ring-[#25D366]" />
          </span>
        )}
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
          {isOpen ? (
            <X className="h-4 w-4 text-white" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="h-7 w-7" />
          )}
        </span>
        <span className="text-sm font-semibold tracking-tight pr-0.5">
          {isOpen ? 'Close' : 'WhatsApp Us'}
        </span>
      </motion.button>
    </div>
  );
}
