'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  FileText,
  Briefcase,
  Cpu,
  Globe,
  Sun,
  Moon,
  Command,
  X,
  Calculator,
  BookOpen,
  Calendar,
} from 'lucide-react';
import { projects } from '@/data/projects';
import { useTheme } from '@/components/layout/ThemeProvider';
import { cn } from '@/lib/utils';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Navigation' | 'Case Studies' | 'Actions';
  href?: string;
  action?: () => void;
  icon: React.ElementType;
}

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-home', title: 'Home', subtitle: 'Overview, capabilities & client results', group: 'Navigation', href: '/', icon: Globe },
      { id: 'nav-solutions', title: 'Solutions & Services', subtitle: 'CRM, SaaS, E-commerce & AI automation', group: 'Navigation', href: '/solutions', icon: Cpu },
      { id: 'nav-products', title: 'Proprietary Products', subtitle: 'Leadify CRM, Kyra ERP, Mindora Wellness', group: 'Navigation', href: '/products', icon: Briefcase },
      { id: 'nav-portfolio', title: 'Portfolio & Case Studies', subtitle: '13+ production systems delivered', group: 'Navigation', href: '/portfolio', icon: Briefcase },
      { id: 'nav-blog', title: 'Engineering Blog', subtitle: 'Architecture, AI & automation insights', group: 'Navigation', href: '/blog', icon: BookOpen },
      { id: 'nav-careers', title: 'Careers & Open Roles', subtitle: 'Join VaidexTech engineering & AI teams', group: 'Navigation', href: '/careers', icon: Briefcase },
      { id: 'nav-industries', title: 'Industries We Serve', subtitle: 'Healthcare, Hospitality, Education, Retail', group: 'Navigation', href: '/industries', icon: Globe },
      { id: 'nav-about', title: 'About VaidexTech', subtitle: 'Founder-led engineering & delivery model', group: 'Navigation', href: '/about', icon: FileText },
      { id: 'nav-contact', title: 'Contact & Book Discovery Call', subtitle: 'Start a project or schedule a 20-min call', group: 'Navigation', href: '/contact', icon: Calendar },
      { id: 'nav-roi', title: 'SaaS Cost vs. Custom ROI Calculator', subtitle: 'Calculate 3-year savings with ₹0 seat fees', group: 'Actions', href: '/#roi-calculator', icon: Calculator },
    ];

    const projectItems: CommandItem[] = projects.map(p => ({
      id: `project-${p.id}`,
      title: p.title,
      subtitle: `${p.category} • ${p.year}`,
      group: 'Case Studies',
      href: `/portfolio/${p.id}`,
      icon: Briefcase,
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-theme',
        title: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Toggle website appearance',
        group: 'Actions',
        action: () => toggleTheme(),
        icon: isDark ? Sun : Moon,
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [isDark, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      item =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const executeItem = useCallback(
    (item: CommandItem) => {
      setOpen(false);
      setQuery('');
      if (item.action) {
        item.action();
      } else if (item.href) {
        router.push(item.href);
      }
    },
    [router]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedIndex(0);
        setOpen(prev => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setSelectedIndex(0);
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-neutral-950/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200 dark:border-neutral-800">
              <Search className="w-5 h-5 text-neutral-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={e => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search pages, case studies, or actions..."
                className="flex-1 bg-transparent text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-neutral-500">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => executeItem(item)}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={cn(
                            'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors',
                            isSelected
                              ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300'
                              : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                          )}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={cn(
                                'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                                isSelected
                                  ? 'bg-brand-600 text-white'
                                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
                              )}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{item.title}</p>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">
                              {item.group}
                            </span>
                            {isSelected && <ArrowRight className="w-4 h-4 text-brand-500" />}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border-t border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </div>
              <span className="flex items-center gap-1">
                <Command className="w-3 h-3" />K
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
