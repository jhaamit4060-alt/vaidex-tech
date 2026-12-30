'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { navigationItems } from '@/data/navigation';
import { useTheme } from './ThemeProvider';
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  Search,
} from 'lucide-react';
import { openCommandPalette } from '@/components/navigation/CommandPalette';

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const dropdownItems: Record<string, typeof navigationItems> = {
    solutions: [
      { label: 'Business Automation & CRM', href: '/solutions#business-automation' },
      { label: 'Custom Software & SaaS', href: '/solutions#custom-software' },
      { label: 'Website & E-commerce', href: '/solutions#website-ecommerce' },
      { label: 'AI-Powered Solutions', href: '/solutions#ai-solutions' },
    ],
    products: [
      { label: 'Leadify CRM', href: '/products#leadify-crm' },
      { label: 'Kyra Billing & ERP', href: '/products#kyra-enterprises' },
      { label: 'Mindora Wellness', href: '/products#mindora' },
      { label: 'Upcoming Products', href: '/products#upcoming' },
    ],
    industries: [
      { label: 'Healthcare & Clinics', href: '/industries#healthcare' },
      { label: 'Hospitality & Hotels', href: '/industries#hospitality' },
      { label: 'Education & Coaching', href: '/industries#education' },
      { label: 'Retail & E-commerce', href: '/industries#retail-ecommerce' },
      { label: 'Real Estate & Property', href: '/industries#real-estate' },
      { label: 'Professional Services', href: '/industries#professional-services' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Engineering Blog', href: '/blog' },
      { label: 'Contact & Consultation', href: '/contact' },
    ],
  };

  const openDropdown = (key: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(key);
  };

  const closeDropdown = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  const isDarkHeroUnscrolled = pathname === '/' && !isScrolled;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 dark:bg-neutral-950/90 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 shadow-sm'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <div className="flex items-center gap-8 lg:gap-12">
            <Link
              href="/"
              className={cn(
                'flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity',
                isDarkHeroUnscrolled ? 'text-white' : 'text-neutral-900 dark:text-white'
              )}
              aria-label="VaidexTech - Home"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-indigo-500 shadow-sm shadow-brand-600/25">
                <svg
                  className="h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 5.5L12 19L19.5 5.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 5.5L12 11L15 5.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
              <span className="hidden sm:block">VaidexTech</span>
            </Link>

            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {navigationItems.map(item => {
                const hasDropdown = !!dropdownItems[item.href.replace('/', '')];
                const isActive = activeDropdown === item.href.replace('/', '');
                const isCurrentRoute =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`)) ||
                  (item.href === '/company' && ['/about', '/careers', '/blog', '/contact'].some(p => pathname.startsWith(p)));

                if (hasDropdown) {
                  const dropdownKey = item.href.replace('/', '');
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => openDropdown(dropdownKey)}
                      onMouseLeave={closeDropdown}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDropdown(isActive ? null : dropdownKey)}
                        className={cn(
                          'flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap',
                          isDarkHeroUnscrolled
                            ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                            : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800',
                          (isActive || isCurrentRoute) &&
                            (isDarkHeroUnscrolled
                              ? 'text-brand-300 bg-white/10'
                              : 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30')
                        )}
                        aria-expanded={isActive}
                        aria-haspopup="true"
                        aria-controls={`${dropdownKey}-dropdown`}
                      >
                        {item.label}
                        <ChevronDown className={cn('h-4 w-4 transition-transform', isActive && 'rotate-180')} />
                      </button>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            id={`${dropdownKey}-dropdown`}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16, ease: 'easeOut' }}
                            className="absolute left-0 top-full pt-2 w-64 z-50"
                            role="menu"
                          >
                            <div className="rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-xl py-2 ring-1 ring-neutral-200 dark:ring-neutral-800">
                              {dropdownItems[dropdownKey].map(subItem => (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href}
                                  className="block px-4 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-colors"
                                  role="menuitem"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'px-3 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap',
                      isDarkHeroUnscrolled
                        ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                        : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800',
                      isCurrentRoute &&
                        (isDarkHeroUnscrolled
                          ? 'text-brand-300 bg-white/10'
                          : 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30')
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={openCommandPalette}
              className={cn(
                'hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors',
                isDarkHeroUnscrolled
                  ? 'border-white/15 bg-white/5 text-neutral-300 hover:text-white hover:bg-white/10'
                  : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              )}
              aria-label="Open quick search (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-black/5 dark:bg-white/10 font-mono">⌘K</kbd>
            </button>

            <button
              onClick={toggleTheme}
              className={cn(
                'p-2 rounded-xl transition-colors',
                isDarkHeroUnscrolled
                  ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                  : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              )}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <div className="hidden lg:flex items-center gap-3">
              <Button size="sm" asChild className="whitespace-nowrap">
                <Link href="/contact">Discuss Your Project</Link>
              </Button>
            </div>

            <button
              className={cn(
                'lg:hidden p-2 rounded-xl transition-colors',
                isDarkHeroUnscrolled
                  ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                  : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map(item => {
                const itemKey = item.href.replace('/', '');
                const hasDropdown = !!dropdownItems[itemKey];
                const isSubOpen = openMobileSubmenu === itemKey;

                if (hasDropdown) {
                  return (
                    <div key={item.href} className="space-y-1">
                      <button
                        className={cn(
                          'flex w-full items-center justify-between px-3 py-2.5 text-base font-medium rounded-xl transition-colors',
                          'text-neutral-600 dark:text-neutral-300',
                          'hover:text-neutral-900 dark:hover:text-white',
                          'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                        )}
                        onClick={() => setOpenMobileSubmenu(isSubOpen ? null : itemKey)}
                        aria-expanded={isSubOpen}
                      >
                        {item.label}
                        <ChevronDown className={cn('h-5 w-5 transition-transform', isSubOpen && 'rotate-180')} />
                      </button>
                      <AnimatePresence>
                        {isSubOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-3 space-y-1"
                          >
                            {dropdownItems[itemKey].map(subItem => (
                              <Link
                                key={subItem.href}
                                href={subItem.href}
                                className="block px-3 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-lg transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'block px-3 py-2.5 text-base font-medium rounded-xl transition-colors',
                      'text-neutral-600 dark:text-neutral-300',
                      'hover:text-neutral-900 dark:hover:text-white',
                      'hover:bg-neutral-100 dark:hover:bg-neutral-800',
                      pathname === item.href && 'text-brand-600 dark:text-brand-400 font-semibold bg-brand-50/50 dark:bg-brand-950/20'
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-col gap-3">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-900">
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Appearance</span>
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 shadow-xs border border-neutral-200 dark:border-neutral-700"
                    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  >
                    {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
                    <span>{isDark ? 'Light' : 'Dark'}</span>
                  </button>
                </div>
                <Button className="w-full" size="md" asChild>
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Discuss Your Project</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}