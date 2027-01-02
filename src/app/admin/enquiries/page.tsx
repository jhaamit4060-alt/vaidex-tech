'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import type { ContactEnquiry, EnquiryStatus } from '@/types';
import { Button } from '@/components/ui/Button';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminLoginScreen } from '@/components/admin/AdminLoginScreen';
import {
  Loader2,
  Trash2,
  Mail,
  Phone,
  Search,
  RefreshCw,
  Receipt,
  CheckCircle2,
  AlertCircle,
  X,
  Calendar,
  Building2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300',
  contacted: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
  quoted: 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300',
  won: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
  closed: 'bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400',
};

export default function AdminEnquiriesPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | EnquiryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/enquiries');
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(r => r.json())
      .then(data => {
        setAuthenticated(Boolean(data.authenticated));
        setAuthChecked(true);
        if (data.authenticated) {
          loadEnquiries();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadEnquiries]);

  const stats = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter(e => e.status === 'new').length,
      quoted: enquiries.filter(e => e.status === 'quoted' || e.status === 'contacted').length,
      won: enquiries.filter(e => e.status === 'won').length,
    };
  }, [enquiries]);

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
        loadEnquiries();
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
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setEnquiries(prev => prev.map(e => (e.id === id ? { ...e, status } : e)));
        setBanner({ type: 'success', text: `Enquiry marked as "${status}".` });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to update enquiry status.' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this enquiry permanently from MongoDB?')) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setEnquiries(prev => prev.filter(e => e.id !== id));
        setBanner({ type: 'success', text: 'Enquiry deleted.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete enquiry.' });
    }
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
        title="Enquiries & Leads CRM"
        subtitle="Sign in with your admin password to view and manage incoming website contact enquiries."
        password={password}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        error={authError}
        loading={authLoading}
      />
    );
  }

  const visibleEnquiries = enquiries.filter(e => {
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      e.fullName.toLowerCase().includes(q) ||
      (e.companyName || '').toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.service.toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell
      title="Enquiries & Leads"
      subtitle="Live contact form submissions saved directly from your website into MongoDB"
      onLogout={handleLogout}
      actions={
        <>
          <Button variant="outline" size="sm" onClick={loadEnquiries} disabled={loading}>
            <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
            Refresh
          </Button>
          <Button size="sm" asChild>
            <Link href="/admin/billing">
              <Receipt className="w-3.5 h-3.5" />
              Create PI / Quote
            </Link>
          </Button>
        </>
      }
    >
      <div className="w-full space-y-5">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Total Enquiries</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            <p className="text-xs text-neutral-500 mt-0.5">Saved in MongoDB</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">New Leads</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
              {stats.newCount}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Awaiting first response</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">In Discussion / Quoted</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">
              {stats.quoted}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Active sales pipeline</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Converted / Won</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.won}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Closed deals</p>
          </div>
        </div>

        {banner && (
          <div
            className={cn(
              'p-4 rounded-xl border flex items-center justify-between gap-4 text-sm',
              banner.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            )}
          >
            <div className="flex items-center gap-2">
              {banner.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'new', 'contacted', 'quoted', 'won', 'closed'] as const).map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors',
                    filterStatus === st
                      ? 'bg-brand-600 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70'
                  )}
                >
                  {st === 'all' ? `All (${enquiries.length})` : st}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search name, company, phone, service..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {visibleEnquiries.length === 0 ? (
            <div className="py-16 text-center text-sm text-neutral-500">
              No contact enquiries yet. Whenever a visitor submits your website contact form, it will appear right here immediately!
            </div>
          ) : (
            <div className="space-y-4">
              {visibleEnquiries.map(enquiry => (
                <div
                  key={enquiry.id}
                  className="p-5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                          {enquiry.fullName}
                        </h3>
                        {enquiry.companyName && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            <Building2 className="w-3.5 h-3.5" />
                            {enquiry.companyName}
                          </span>
                        )}
                        <span
                          className={cn(
                            'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase',
                            STATUS_STYLES[enquiry.status]
                          )}
                        >
                          {enquiry.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-1">
                        {enquiry.service} • {enquiry.industry} • Budget: {enquiry.budget}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={enquiry.status}
                        onChange={e =>
                          handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="won">Won</option>
                        <option value="closed">Closed</option>
                      </select>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/admin/billing">
                          <Receipt className="w-3.5 h-3.5" />
                          Create Quote
                        </Link>
                      </Button>
                      <button
                        type="button"
                        onClick={() => handleDelete(enquiry.id)}
                        className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                        aria-label={`Delete enquiry from ${enquiry.fullName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="inline-flex items-center gap-1 hover:text-brand-600"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {enquiry.email}
                    </a>
                    <a
                      href={`tel:${enquiry.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 hover:text-brand-600"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {enquiry.phone}
                    </a>
                    {enquiry.preferredSlot && (
                      <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        Preferred Call: {enquiry.preferredSlot}
                      </span>
                    )}
                    <span className="text-neutral-400">
                      {new Date(enquiry.createdAt).toLocaleString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <p className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap bg-white dark:bg-neutral-900 p-3.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                    {enquiry.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
