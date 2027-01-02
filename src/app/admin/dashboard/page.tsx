'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminLoginScreen } from '@/components/admin/AdminLoginScreen';
import { formatINR } from '@/lib/billing-utils';
import {
  Loader2,
  Receipt,
  FileText,
  Briefcase,
  ArrowRight,
  Plus,
  Users,
  Gift,
  RefreshCw,
  IndianRupee,
  Inbox,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface OverviewResponse {
  stats: {
    quotationCount: number;
    invoiceCount: number;
    totalQuoted: number;
    totalBilled: number;
    totalCollected: number;
    totalPending: number;
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    totalJobs: number;
    openJobs: number;
    totalApplications: number;
    totalEnquiries: number;
    newEnquiries: number;
  };
  recentEnquiries: Array<{
    id: string;
    fullName: string;
    companyName?: string;
    service: string;
    budget: string;
    status: string;
    createdAt: string;
  }>;
  recentBilling: Array<{
    id: string;
    documentNumber: string;
    type: 'quotation' | 'proforma' | 'invoice';
    status: string;
    clientName: string;
    projectTitle: string;
    grandTotal: number;
    issueDate: string;
  }>;
  recentPosts: Array<{
    id: string;
    slug: string;
    title: string;
    category: string;
    status: string;
    updatedAt: string;
  }>;
  recentApplications: Array<{
    id: string;
    fullName: string;
    jobTitle: string;
    experience: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);

  const loadOverview = useCallback(async () => {
    setLoadingOverview(true);
    try {
      const res = await fetch('/api/admin/overview');
      if (res.ok) {
        const data = await res.json();
        setOverview(data);
      }
    } catch {
      // ignore
    } finally {
      setLoadingOverview(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(r => r.json())
      .then(data => {
        setAuthenticated(Boolean(data.authenticated));
        setAuthChecked(true);
        if (data.authenticated) {
          loadOverview();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Invalid password');
      } else {
        setAuthenticated(true);
        setPassword('');
        loadOverview();
      }
    } catch {
      setAuthError('Failed to sign in');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setOverview(null);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07090F]">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLoginScreen
        title="VaidexTech Admin OS"
        subtitle="Sign in once to manage Quotations & Bills, Business Profile, Blog Articles, and Careers."
        password={password}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        error={authError}
        loading={authLoading}
      />
    );
  }

  const stats = overview?.stats;

  return (
    <AdminShell
      title="Executive Dashboard"
      subtitle="Live MongoDB overview across proposals, revenue, blog content, and hiring"
      onLogout={handleLogout}
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={loadOverview}
            disabled={loadingOverview}
            className="gap-1.5"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', loadingOverview && 'animate-spin')} />
            Refresh
          </Button>
          <Button asChild size="sm" className="gap-1.5">
            <Link href="/admin/billing">
              <Plus className="w-3.5 h-3.5" />
              New Quotation / Bill
            </Link>
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-neutral-500">
              <span>Quotations &amp; Pipeline</span>
              <span className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
                <Receipt className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3 tabular-nums">
              {stats ? formatINR(stats.totalQuoted) : '—'}
            </p>
            <p className="text-xs text-neutral-500 mt-1.5">
              {stats ? `${stats.quotationCount} quotations saved in DB` : 'Loading...'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-neutral-500">
              <span>Collected Revenue</span>
              <span className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                <IndianRupee className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-3 tabular-nums">
              {stats ? formatINR(stats.totalCollected) : '—'}
            </p>
            <p className="text-xs text-neutral-500 mt-1.5">
              {stats
                ? `${stats.invoiceCount} bills • ${formatINR(stats.totalPending)} pending`
                : 'Loading...'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-neutral-500">
              <span>Blog Content</span>
              <span className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
                <FileText className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3 tabular-nums">
              {stats ? stats.totalPosts : '—'}
            </p>
            <p className="text-xs text-neutral-500 mt-1.5">
              {stats ? `${stats.publishedPosts} published • ${stats.draftPosts} drafts` : 'Loading...'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-neutral-500">
              <span>Careers &amp; Applicants</span>
              <span className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
                <Users className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3 tabular-nums">
              {stats ? stats.openJobs : '—'} Open
            </p>
            <p className="text-xs text-neutral-500 mt-1.5">
              {stats ? `${stats.totalApplications} candidate applications` : 'Loading...'}
            </p>
          </div>
        </div>

        {/* Studio Quick-Launch Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border-2 border-indigo-500/25 shadow-xs flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                  <Gift className="w-3 h-3" />
                  1-Yr Free Domain
                </span>
              </div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1.5">
                Quotations, Bills &amp; Business Profile
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Create itemized client quotes, GST invoices, configure company bank/GSTIN details, save in MongoDB, and export crisp A4 PDFs.
              </p>
            </div>
            <Button asChild className="w-full justify-between">
              <Link href="/admin/billing">
                Open Billing Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-[11px] font-semibold">
                  Markdown + SEO
                </span>
              </div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1.5">
                Blog Content Studio
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Write, preview, and publish engineering articles with built-in SEO meta title and meta description character counters.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full justify-between">
              <Link href="/admin/blog">
                Open Blog Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-xs flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-[11px] font-semibold">
                  Jobs + Applicants
                </span>
              </div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1.5">
                Careers &amp; Hiring Studio
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Publish remote or hybrid job openings, manage hiring pipelines, and review incoming candidate applications.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full justify-between">
              <Link href="/admin/careers">
                Open Careers Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Live Activity Panels */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Receipt className="w-4 h-4 text-indigo-500" />
                Recent Quotations &amp; Bills
              </h2>
              <Link
                href="/admin/billing"
                className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
              >
                View All →
              </Link>
            </div>

            {!overview || overview.recentBilling.length === 0 ? (
              <div className="py-12 text-center text-sm text-neutral-500">
                No quotations or bills saved yet. Create your first one in <strong>Quotations &amp; Bills</strong>.
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {overview.recentBilling.map(doc => (
                  <Link
                    key={doc.id}
                    href="/admin/billing"
                    className="py-3.5 px-2 flex items-center justify-between gap-4 hover:bg-neutral-50 dark:hover:bg-neutral-950/60 rounded-xl transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase',
                            doc.type === 'quotation'
                              ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                              : doc.type === 'proforma'
                                ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                                : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          )}
                        >
                          {doc.type === 'quotation'
                            ? 'Quote'
                            : doc.type === 'proforma'
                              ? 'PI'
                              : 'Bill'}
                        </span>
                        <span className="text-xs font-mono text-neutral-500">
                          {doc.documentNumber}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate mt-1">
                        {doc.clientName} — {doc.projectTitle}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-neutral-900 dark:text-white tabular-nums">
                        {formatINR(doc.grandTotal)}
                      </p>
                      <p className="text-[11px] uppercase text-neutral-500">{doc.status}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="xl:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Inbox className="w-4 h-4 text-emerald-500" />
                  Recent Contact Enquiries
                  {stats && stats.newEnquiries > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                      {stats.newEnquiries} New
                    </span>
                  )}
                </h2>
                <Link
                  href="/admin/enquiries"
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  View All →
                </Link>
              </div>
              {!overview || !overview.recentEnquiries || overview.recentEnquiries.length === 0 ? (
                <p className="text-sm text-neutral-500 py-4 text-center">
                  No contact enquiries yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {overview.recentEnquiries.map(enq => (
                    <Link
                      key={enq.id}
                      href="/admin/enquiries"
                      className="block p-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-indigo-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                        <span className="truncate">{enq.service}</span>
                        <span className="uppercase font-semibold">{enq.status}</span>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-1 mt-0.5">
                        {enq.fullName}
                        {enq.companyName ? ` (${enq.companyName})` : ''} • {enq.budget}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  Recent Blog Articles
                </h2>
                <Link
                  href="/admin/blog"
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Manage →
                </Link>
              </div>
              {!overview || overview.recentPosts.length === 0 ? (
                <p className="text-sm text-neutral-500 py-4 text-center">No articles yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {overview.recentPosts.map(post => (
                    <Link
                      key={post.id}
                      href="/admin/blog"
                      className="block p-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-indigo-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                        <span>{post.category}</span>
                        <span className="uppercase font-semibold">{post.status}</span>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-1 mt-0.5">
                        {post.title}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  Recent Applications
                </h2>
                <Link
                  href="/admin/careers"
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Review →
                </Link>
              </div>
              {!overview || overview.recentApplications.length === 0 ? (
                <p className="text-sm text-neutral-500 py-4 text-center">No applications yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {overview.recentApplications.map(app => (
                    <Link
                      key={app.id}
                      href="/admin/careers"
                      className="block p-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-indigo-500/40 transition-colors"
                    >
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                        {app.fullName}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {app.jobTitle} • {app.experience}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
