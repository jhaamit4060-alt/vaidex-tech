'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import type { EmploymentType, JobApplication, JobPosting, JobStatus, WorkMode } from '@/types';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Button } from '@/components/ui/Button';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminLoginScreen } from '@/components/admin/AdminLoginScreen';
import {
  Plus,
  Save,
  Trash2,
  Eye,
  Edit3,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Briefcase,
  Users,
  XCircle,
  Mail,
  Phone,
  Link2,
  Search,
  X,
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
    "## About the Role\n\nDescribe the mission and impact of this position...\n\n## What You'll Do\n- Responsibility one\n- Responsibility two\n\n## What We're Looking For\n- Requirement one\n- Requirement two\n\n## Perks & Culture\n- Remote-first flexibility\n- High ownership on real products\n",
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

  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | JobStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editor, setEditor] = useState<JobEditorState>(EMPTY_JOB);
  const [slugTouched, setSlugTouched] = useState(false);
  const [viewMode, setViewMode] = useState<'saved' | 'write' | 'preview' | 'applications'>('saved');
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

  const stats = useMemo(() => {
    const open = jobs.filter(j => j.status === 'open').length;
    const drafts = jobs.filter(j => j.status === 'draft').length;
    const closed = jobs.filter(j => j.status === 'closed').length;
    return { total: jobs.length, open, drafts, closed, apps: applications.length };
  }, [jobs, applications]);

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
    setViewMode('write');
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
    if (!confirm('Delete this job posting permanently from MongoDB?')) return;
    try {
      const res = await fetch(`/api/jobs/${slug}`, { method: 'DELETE' });
      if (res.ok) {
        await loadData();
        if (editor.originalSlug === slug) {
          setEditor(EMPTY_JOB);
          setSlugTouched(false);
        }
        setBanner({ type: 'success', text: 'Job posting deleted.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete job posting.' });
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
        title="Careers & Hiring Studio"
        subtitle="Sign in with your admin password to post jobs, manage openings, and review applications."
        password={password}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        error={authError}
        loading={authLoading}
      />
    );
  }

  const visibleJobs = jobs.filter(job => {
    if (filterStatus !== 'all' && job.status !== filterStatus) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      job.title.toLowerCase().includes(q) ||
      job.department.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell
      title="Careers & Hiring"
      subtitle="Publish open roles and review incoming candidate applications from MongoDB"
      onLogout={handleLogout}
      actions={
        <>
          <Button variant="outline" size="sm" asChild>
            <Link href="/careers" target="_blank">
              View Live Careers
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </Button>
          <Button size="sm" onClick={startNewJob}>
            <Plus className="w-4 h-4" />
            Post New Job
          </Button>
        </>
      }
    >
      <div className="w-full space-y-5">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Total Job Postings</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            <p className="text-xs text-neutral-500 mt-0.5">Stored in MongoDB</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Open &amp; Hiring</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.open}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Live on /careers</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Drafts / Closed</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
              {stats.drafts + stats.closed}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">
              {stats.drafts} drafts • {stats.closed} closed
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Applications Received</p>
            <p className="text-2xl font-bold text-brand-600 dark:text-brand-400 mt-1">
              {stats.apps}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Candidate submissions</p>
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
            <div className="flex items-center gap-3">
              {editor.originalSlug && editor.status === 'open' && (
                <Link
                  href={`/careers/${editor.originalSlug}`}
                  target="_blank"
                  className="font-semibold underline shrink-0"
                >
                  Open Live Job →
                </Link>
              )}
              <button
                type="button"
                onClick={() => setBanner(null)}
                className="opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Unified Full-Width Toolbar */}
        <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('saved')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'saved'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Saved Roles ({jobs.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('write')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'write'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Role
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'preview'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode('applications')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'applications'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Users className="w-3.5 h-3.5" />
              Applications ({applications.length})
            </button>
          </div>

          {(viewMode === 'write' || viewMode === 'preview') && (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={saving}
                onClick={() => saveJob('draft')}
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
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Close Role
                </Button>
              )}
              <Button type="button" size="sm" disabled={saving} onClick={() => saveJob('open')}>
                {saving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                {editor.originalSlug ? 'Publish / Update Job' : 'Publish Job'}
              </Button>
            </div>
          )}
        </div>

        {/* Workspace Content (100% Full Width) */}
        {viewMode === 'applications' ? (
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
        ) : viewMode === 'saved' ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'open', 'draft', 'closed'] as const).map(st => (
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
                    {st === 'all' ? `All (${jobs.length})` : st}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search role, department, location..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {visibleJobs.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-sm text-neutral-500">No job postings match this filter.</p>
                <Button size="sm" onClick={startNewJob}>
                  <Plus className="w-4 h-4" />
                  Post New Job
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      <th className="py-3 px-4">Role Title</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Mode &amp; Type</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {visibleJobs.map(job => (
                      <tr
                        key={job.id}
                        className="hover:bg-neutral-50/80 dark:hover:bg-neutral-950/60 transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-neutral-900 dark:text-white">
                            {job.title}
                          </p>
                          <p className="text-xs font-mono text-neutral-500 mt-0.5">
                            /careers/{job.slug}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-neutral-600 dark:text-neutral-300 whitespace-nowrap">
                          {job.department}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                          {job.workMode} • {job.employmentType}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                          {job.location}
                        </td>
                        <td className="py-3.5 px-4 text-center whitespace-nowrap">
                          <span
                            className={cn(
                              'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase',
                              job.status === 'open'
                                ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                                : job.status === 'draft'
                                  ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                                  : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                            )}
                          >
                            {job.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => selectJob(job)}
                            >
                              Edit
                            </Button>
                            {job.status === 'open' && (
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/careers/${job.slug}`} target="_blank">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                              </Button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDelete(job.slug)}
                              className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                              aria-label={`Delete ${job.title}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : viewMode === 'preview' ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 max-w-4xl mx-auto space-y-4">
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
            <p className="text-base text-neutral-600 dark:text-neutral-400">{editor.summary}</p>
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <MarkdownRenderer content={editor.description} />
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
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
                  onChange={e => setEditor(p => ({ ...p, workMode: e.target.value as WorkMode }))}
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
                    setEditor(p => ({ ...p, employmentType: e.target.value as EmploymentType }))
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
                rows={13}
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

            <div className="flex items-center gap-2 pt-1">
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
      </div>
    </AdminShell>
  );
}
