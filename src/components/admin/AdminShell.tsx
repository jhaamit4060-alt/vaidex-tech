'use client';

import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { AdminDbStatusBadge } from '@/components/admin/AdminDbStatusBadge';
import { useTheme } from '@/components/layout/ThemeProvider';
import { Button } from '@/components/ui/Button';
import {
  LayoutDashboard,
  Receipt,
  FileText,
  Briefcase,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  ChevronRight,
  Gift,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Inbox,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminShellProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  onLogout: () => void;
  children: ReactNode;
}

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      {
        label: 'Dashboard',
        href: '/admin/dashboard',
        icon: LayoutDashboard,
        description: 'KPIs & live overview',
      },
    ],
  },
  {
    label: 'Finance & Proposals',
    items: [
      {
        label: 'Quotations & Bills',
        href: '/admin/billing',
        icon: Receipt,
        description: 'PI, quotes, invoices & GST',
      },
      {
        label: 'Enquiries & Leads',
        href: '/admin/enquiries',
        icon: Inbox,
        description: 'Website contact leads',
      },
    ],
  },
  {
    label: 'Content & Hiring',
    items: [
      {
        label: 'Blog Studio',
        href: '/admin/blog',
        icon: FileText,
        description: 'Articles & SEO meta',
      },
      {
        label: 'Careers & Hiring',
        href: '/admin/careers',
        icon: Briefcase,
        description: 'Jobs & applications',
      },
    ],
  },
] as const;

export function AdminShell({ title, subtitle, actions, onLogout, children }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordSource, setPasswordSource] = useState<'database' | 'env' | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!passwordModalOpen) return;
    fetch('/api/admin/password')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data?.source) setPasswordSource(data.source);
      })
      .catch(() => undefined);
  }, [passwordModalOpen]);

  const handlePasswordChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    setPasswordFeedback(null);
    try {
      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordFeedback({
          type: 'error',
          text: data.message || 'Failed to update password.',
        });
      } else {
        setPasswordSource('database');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setPasswordFeedback({
          type: 'success',
          text: data.message || 'Password updated in database!',
        });
      }
    } catch {
      setPasswordFeedback({
        type: 'error',
        text: 'Network error while updating password.',
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B0F1A] text-slate-200 border-r border-white/10 select-none">
      {/* Brand Lockup */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2.5 hover:opacity-90 transition-opacity"
        >
          <BrandLogo variant="dark" size="sm" />
          <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6" aria-label="Admin Navigation">
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'group relative flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-brand-600 text-white shadow-lg shadow-indigo-950/50'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={cn(
                          'w-4 h-4 shrink-0',
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-300'
                        )}
                      />
                      <div className="min-w-0">
                        <p className="truncate leading-tight">{item.label}</p>
                        <p
                          className={cn(
                            'text-[10px] truncate mt-0.5',
                            isActive ? 'text-indigo-100/80' : 'text-slate-500'
                          )}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={cn(
                        'w-3.5 h-3.5 shrink-0 transition-transform',
                        isActive
                          ? 'text-white/90 translate-x-0.5'
                          : 'text-slate-600 opacity-0 group-hover:opacity-100'
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Status & Actions */}
      <div className="p-3.5 border-t border-white/10 space-y-2 shrink-0 bg-[#080B14]">
        <AdminDbStatusBadge variant="dark" />
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] transition-colors"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {isDark ? 'Light' : 'Dark'}
          </button>
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] transition-colors"
          >
            Live Site
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => {
            setPasswordFeedback(null);
            setPasswordModalOpen(true);
            setMobileOpen(false);
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-indigo-200 hover:text-white bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/25 transition-colors"
        >
          <KeyRound className="w-3.5 h-3.5" />
          Change Password
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-red-300 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-neutral-100/80 dark:bg-[#07090F] print:block print:min-h-0 print:h-auto print:bg-white">
      {/* Desktop Fixed Full-Height Left Sidebar */}
      <aside className="no-print hidden lg:block fixed inset-y-0 left-0 w-64 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Right Full-Width Workspace */}
      <div className="lg:pl-64 min-h-screen flex flex-col print:pl-0 print:block print:w-full print:min-h-0">
        {/* Sticky Top Workspace Header */}
        <header className="no-print sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-white truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </header>

        {/* Full-Width Content Canvas */}
        <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 print:p-0 print:w-full">
          {children}
        </div>
      </div>

      {/* Change Password Modal (Stored in MongoDB) */}
      {passwordModalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setPasswordModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-500" />
                  Change Admin Password
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Saved securely (salted scrypt hash) in MongoDB — takes effect immediately without editing .env or redeploying Vercel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {passwordSource && (
              <div className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs flex items-center justify-between">
                <span className="text-neutral-500">Current Password Source</span>
                <span
                  className={cn(
                    'font-semibold',
                    passwordSource === 'database'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  )}
                >
                  {passwordSource === 'database' ? 'MongoDB (Database)' : '.env Fallback'}
                </span>
              </div>
            )}

            {passwordFeedback && (
              <div
                className={cn(
                  'p-3 rounded-xl border text-xs flex items-center gap-2',
                  passwordFeedback.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                )}
              >
                {passwordFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{passwordFeedback.text}</span>
              </div>
            )}

            <form onSubmit={handlePasswordChangeSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  New Password (min 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter new strong password"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPasswordModalOpen(false)}
                >
                  Close
                </Button>
                <Button type="submit" size="sm" disabled={savingPassword} className="gap-1.5">
                  {savingPassword ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <KeyRound className="w-3.5 h-3.5" />
                  )}
                  Save New Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
