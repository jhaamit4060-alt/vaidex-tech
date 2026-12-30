'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { EmploymentType, JobApplication, JobPosting, JobStatus, WorkMode } from '@/types';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Button } from '@/components/ui/Button';
import {
  Lock,
  Plus,
  Save,
  Trash2,
  Eye,
  Edit3,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Briefcase,
  Sparkles,
  Users,
  XCircle,
  FileText,
  Mail,
  Phone,
  Link2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface JobEditorState {
  originalSlug: string | null;
  title: string;
  slug: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experience: string;
  salaryRange: string;
  summary: string;
  description: string;
  skills: string;
  applyUrl: string;
  status: JobStatus;
  featured: boolean;
}

const EMPTY_JOB: JobEditorState = {
  originalSlug: null,
  title: '',
  slug: '',
  department: 'Engineering',
  location: 'Remote (India)',
  workMode: 'Remote',
  employmentType: 'Full-time',
  experience: '2–4 years',
  salaryRange: '',
  summary: '',
  description:
    '## About the Role\n\nDescribe the mission and impact of this position...\n\n## What You\'ll Do\n- Responsibility one\n- Responsibility two\n\n## What We\'re Looking For\n- Requirement one\n- Requirement two\n\n## Perks & Culture\n- Remote-first flexibility\n- High ownership on real products\n',
  skills: 'Next.js, TypeScript, PostgreSQL',
  applyUrl: '',
  status: 'open',
  featured: false,
};

function toSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminCareersPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'jobs' | 'applications'>('jobs');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | JobStatus>('all');
  const [editor, setEditor] = useState<JobEditorState>(EMPTY_JOB);
  const [slugTouched, setSlugTouched] = useState(false);
  const [viewMode, setViewMode] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [jobsRes, appsRes] = await Promise.all([
        fetch('/api/jobs?all=1'),
        fetch('/api/careers/apply'),
      ]);
      if (jobsRes.ok) {
        const data = await jobsRes.json();
        setJobs(data.jobs || []);
      }
      if (appsRes.ok) {
        const data = await appsRes.json();
        setApplications(data.applications || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(r => r.json())
      .then(data => {
        setAuthenticated(Boolean(data.authenticated));
        setAuthChecked(true);
        if (data.authenticated) {
          loadData();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadData]);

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
        loadData();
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
    setJobs([]);
    setApplications([]);
  };

  const startNewJob = () => {
    setEditor(EMPTY_JOB);
    setSlugTouched(false);
    setBanner(null);
    setViewMode('write');
    setActiveTab('jobs');
  };

  const selectJob = (job: JobPosting) => {
    setEditor({
      originalSlug: job.slug,
      title: job.title,
      slug: job.slug,
      department: job.department,
      location: job.location,
      workMode: job.workMode,
      employmentType: job.employmentType,
      experience: job.experience,
      salaryRange: job.salaryRange || '',
      summary: job.summary,
      description: job.description,
      skills: job.skills.join(', '),
      applyUrl: job.applyUrl || '',
      status: job.status,
      featured: job.featured,
    });
    setSlugTouched(true);
    setBanner(null);
    setActiveTab('jobs');
  };

  const handleTitleChange = (val: string) => {
    setEditor(prev => ({
      ...prev,
      title: val,
      slug: !slugTouched && !prev.originalSlug ? toSlug(val) : prev.slug,
    }));
  };

  const saveJob = async (targetStatus?: JobStatus) => {
    setSaving(true);
    setBanner(null);

    const statusToSave = targetStatus ?? editor.status;
    const payload = {
      title: editor.title,
      slug: editor.slug || undefined,
      department: editor.department,
      location: editor.location,
      workMode: editor.workMode,
      employmentType: editor.employmentType,
      experience: editor.experience,
      salaryRange: editor.salaryRange || undefined,
      summary: editor.summary,
      description: editor.description,
      skills: editor.skills
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      applyUrl: editor.applyUrl || undefined,
      status: statusToSave,
      featured: editor.featured,
    };

    try {
      const isEditing = Boolean(editor.originalSlug);
      const url = isEditing ? `/api/jobs/${editor.originalSlug}` : '/api/jobs';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to save job posting');
      }

      const saved: JobPosting = data.job;
      setEditor(prev => ({
        ...prev,
        originalSlug: saved.slug,
        slug: saved.slug,
        status: saved.status,
      }));
      setSlugTouched(true);
      await loadData();
      setBanner({
        type: 'success',
        text:
          saved.status === 'open'
            ? `Published "${saved.title}" — now live on /careers!`
            : saved.status === 'closed'
              ? `Marked "${saved.title}" as closed.`
              : `Saved draft "${saved.title}".`,
      });
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save job posting',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('Delete this job posting permanently?')) return;
    try {
      const res = await fetch(`/api/jobs/${slug}`, { method: 'DELETE' });
      if (res.ok) {
        await loadData();
        if (editor.originalSlug === slug) {
          startNewJob();
        }
        setBanner({ type: 'success', text: 'Job posting deleted.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete job posting.' });
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-neutral-950">
        <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 bg-neutral-50 dark:bg-neutral-950">
        <div className="w-full max-w-md p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Careers Admin Studio
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
            Sign in with your admin password to post jobs, manage openings, and review applications.
          </p>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={authLoading}>
              {authLoading ? 'Signing in...' : 'Sign In to Careers Studio'}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const visibleJobs = jobs.filter(j => (filterStatus === 'all' ? true : j.status === filterStatus));

  return (
    <div className="min-h-screen pt-24 pb-16 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Sparkles className="w-3.5 h-3.5" />
              Hiring Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
              Careers Admin Panel
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="outline" size="sm" onClick={startNewJob} className="gap-1.5">
              <Plus className="w-4 h-4" />
              Post New Job
            </Button>
            <Button variant="ghost" size="sm" asChild className="gap-1.5">
              <Link href="/admin/blog">
                <FileText className="w-3.5 h-3.5" />
                Blog Admin
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="gap-1.5">
              <Link href="/careers" target="_blank">
                View Live Careers
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-1.5 text-neutral-500"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('jobs')}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors',
              activeTab === 'jobs'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            )}
          >
            <Briefcase className="w-4 h-4" />
            Job Postings ({jobs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('applications')}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors',
              activeTab === 'applications'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            )}
          >
            <Users className="w-4 h-4" />
            Applications ({applications.length})
          </button>
        </div>

        {banner && (
          <div
            className={cn(
              'mb-6 p-4 rounded-xl border flex items-center justify-between gap-4 text-sm',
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
            {editor.originalSlug && editor.status === 'open' && (
              <Link
                href={`/careers/${editor.originalSlug}`}
                target="_blank"
                className="font-semibold underline shrink-0"
              >
                Open Live Job →
              </Link>
            )}
          </div>
        )}

        {activeTab === 'applications' ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
              Candidate Applications ({applications.length})
            </h2>
            {applications.length === 0 ? (
              <div className="py-16 text-center text-sm text-neutral-500">
                No applications received yet. Applications submitted on `/careers/[slug]` will appear here.
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map(app => (
                  <div
                    key={app.id}
                    className="p-5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                          {app.fullName}
                        </h3>
                        <p className="text-xs font-medium text-brand-600 dark:text-brand-400">
                          Applied for: {app.jobTitle} • Experience: {app.experience}
                        </p>
                      </div>
                      <span className="text-xs text-neutral-500">
                        {new Date(app.createdAt).toLocaleString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
                      <a
                        href={`mailto:${app.email}`}
                        className="inline-flex items-center gap-1 hover:text-brand-600"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {app.email}
                      </a>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" />
                        {app.phone}
                      </span>
                      <a
                        href={app.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        Resume / Portfolio
                      </a>
                    </div>

                    <p className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap bg-white dark:bg-neutral-900 p-3.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                      {app.coverNote}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar: Jobs List */}
            <aside className="lg:col-span-4 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-brand-500" />
                  Roles ({jobs.length})
                </h2>
                <div className="flex gap-1">
                  {(['all', 'open', 'draft', 'closed'] as const).map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFilterStatus(st)}
                      className={cn(
                        'px-2 py-1 rounded-lg text-[11px] font-medium capitalize transition-colors',
                        filterStatus === st
                          ? 'bg-brand-600 text-white'
                          : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
                {visibleJobs.map(job => {
                  const isActive = editor.originalSlug === job.slug;
                  return (
                    <div
                      key={job.id}
                      className={cn(
                        'p-3 rounded-xl border transition-colors cursor-pointer group',
                        isActive
                          ? 'bg-brand-50/70 dark:bg-brand-950/30 border-brand-500/50'
                          : 'bg-neutral-50/60 dark:bg-neutral-950/50 border-neutral-200 dark:border-neutral-800 hover:border-brand-500/40'
                      )}
                      onClick={() => selectJob(job)}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase',
                            job.status === 'open'
                              ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                              : job.status === 'draft'
                                ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                                : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                          )}
                        >
                          {job.status}
                        </span>
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation();
                            handleDelete(job.slug);
                          }}
                          className="p-1 rounded text-neutral-400 hover:text-red-500 opacity-70 group-hover:opacity-100"
                          aria-label={`Delete ${job.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-2">
                        {job.title}
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">
                        {job.department} • {job.workMode} • {job.employmentType}
                      </p>
                    </div>
                  );
                })}

                {visibleJobs.length === 0 && (
                  <p className="text-sm text-neutral-500 text-center py-8">
                    No job postings in this filter.
                  </p>
                )}
              </div>
            </aside>

            {/* Main Job Editor */}
            <main className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('write')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                      viewMode === 'write'
                        ? 'bg-brand-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                    )}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Role
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                      viewMode === 'preview'
                        ? 'bg-brand-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                    )}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Live Preview
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={saving}
                    onClick={() => saveJob('draft')}
                    className="gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Draft
                  </Button>
                  {editor.originalSlug && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={saving}
                      onClick={() => saveJob('closed')}
                      className="gap-1.5 text-neutral-600 dark:text-neutral-300"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Close Role
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    disabled={saving}
                    onClick={() => saveJob('open')}
                    className="gap-1.5"
                  >
                    {saving ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    {editor.originalSlug ? 'Publish / Update Job' : 'Publish Job'}
                  </Button>
                </div>
              </div>

              {viewMode === 'preview' ? (
                <div className="py-4 space-y-4">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-semibold">
                      {editor.department || 'Engineering'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">
                      {editor.workMode}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                      {editor.employmentType}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
                    {editor.title || 'Untitled Job Opening'}
                  </h2>
                  <p className="text-sm text-neutral-500">
                    {editor.location} • {editor.experience}
                    {editor.salaryRange ? ` • ${editor.salaryRange}` : ''}
                  </p>
                  <p className="text-base text-neutral-600 dark:text-neutral-400">
                    {editor.summary}
                  </p>
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <MarkdownRenderer content={editor.description} />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={editor.title}
                      onChange={e => handleTitleChange(e.target.value)}
                      placeholder="e.g. Senior Full-Stack Engineer (Next.js & TypeScript)"
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        URL Slug
                      </label>
                      <input
                        type="text"
                        value={editor.slug}
                        onChange={e => {
                          setSlugTouched(true);
                          setEditor(p => ({ ...p, slug: e.target.value }));
                        }}
                        placeholder="auto-generated-from-title"
                        className="w-full px-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Department *
                      </label>
                      <input
                        type="text"
                        value={editor.department}
                        onChange={e => setEditor(p => ({ ...p, department: e.target.value }))}
                        placeholder="Engineering, AI & Automation, Design, Growth"
                        className="w-full px-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Location *
                      </label>
                      <input
                        type="text"
                        value={editor.location}
                        onChange={e => setEditor(p => ({ ...p, location: e.target.value }))}
                        placeholder="Remote (India)"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Work Mode *
                      </label>
                      <select
                        value={editor.workMode}
                        onChange={e =>
                          setEditor(p => ({ ...p, workMode: e.target.value as WorkMode }))
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="Remote">Remote</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="On-site">On-site</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Employment Type *
                      </label>
                      <select
                        value={editor.employmentType}
                        onChange={e =>
                          setEditor(p => ({
                            ...p,
                            employmentType: e.target.value as EmploymentType,
                          }))
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Experience Required *
                      </label>
                      <input
                        type="text"
                        value={editor.experience}
                        onChange={e => setEditor(p => ({ ...p, experience: e.target.value }))}
                        placeholder="e.g. 2–4 years or Freshers welcome"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Salary / Compensation (optional)
                      </label>
                      <input
                        type="text"
                        value={editor.salaryRange}
                        onChange={e => setEditor(p => ({ ...p, salaryRange: e.target.value }))}
                        placeholder="e.g. ₹12L – ₹20L / year"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Short Summary *
                    </label>
                    <textarea
                      rows={2}
                      value={editor.summary}
                      onChange={e => setEditor(p => ({ ...p, summary: e.target.value }))}
                      placeholder="1–2 sentence overview shown on the /careers listing card..."
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Full Job Description (Markdown) *
                    </label>
                    <textarea
                      rows={12}
                      value={editor.description}
                      onChange={e => setEditor(p => ({ ...p, description: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Skills (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={editor.skills}
                        onChange={e => setEditor(p => ({ ...p, skills: e.target.value }))}
                        placeholder="Next.js, TypeScript, PostgreSQL, AI"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        External Apply URL (optional — leave blank for built-in form)
                      </label>
                      <input
                        type="url"
                        value={editor.applyUrl}
                        onChange={e => setEditor(p => ({ ...p, applyUrl: e.target.value }))}
                        placeholder="https://forms.gle/..."
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      id="featured-job-checkbox"
                      type="checkbox"
                      checked={editor.featured}
                      onChange={e => setEditor(p => ({ ...p, featured: e.target.checked }))}
                      className="rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
                    />
                    <label
                      htmlFor="featured-job-checkbox"
                      className="text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      Mark as Priority Hiring (pinned to the top of `/careers`)
                    </label>
                  </div>
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
}
