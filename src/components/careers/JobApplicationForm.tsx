'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Link2,
} from 'lucide-react';

interface JobApplicationFormProps {
  jobSlug: string;
  jobTitle: string;
  applyUrl?: string;
}

export function JobApplicationForm({ jobSlug, jobTitle, applyUrl }: JobApplicationFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    id: string;
    applicantName: string;
    email: string;
  } | null>(null);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobSlug,
          fullName,
          email,
          phone,
          experience,
          portfolioUrl,
          coverNote,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit application');
      }

      setSubmittedReceipt({
        id: data.application?.id || `app-${Date.now()}`,
        applicantName: fullName.trim(),
        email: email.trim(),
      });
      setStatus({
        type: 'success',
        text: data.message || 'Application received! Our HR team will reach out within 48 hours.',
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setExperience('');
      setPortfolioUrl('');
      setCoverNote('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (applyUrl) {
    return (
      <div className="rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-lg">
        <div className="p-6 bg-gradient-to-r from-[#0F172A] to-[#1E1B4B] text-white">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" />
            External Portal
          </span>
          <h2 className="text-xl font-bold mt-1">Apply for {jobTitle}</h2>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Applications for this position are managed through our external application portal.
          </p>
          <Button size="lg" className="w-full" asChild>
            <a href={applyUrl} target="_blank" rel="noopener noreferrer">
              Apply Now
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    );
  }

  if (submittedReceipt) {
    return (
      <div
        id="apply"
        className="rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-emerald-200 dark:border-emerald-800/70 shadow-xl shadow-neutral-950/5"
      >
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-700 to-teal-700 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-100 mb-1">
            <CheckCircle2 className="w-4 h-4" />
            Message from VaidexTech HR
          </div>
          <h2 className="text-xl font-bold">Application Received!</h2>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Hi <strong className="text-neutral-950 dark:text-white">{submittedReceipt.applicantName}</strong>,
            thank you for applying for{' '}
            <strong className="text-neutral-950 dark:text-white">{jobTitle}</strong>. Our HR &amp;
            Engineering team has received your application and sent a confirmation to{' '}
            <span className="font-medium text-brand-600 dark:text-brand-400">
              {submittedReceipt.email}
            </span>
            .
          </p>

          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-500">Reference ID</span>
              <span className="font-mono font-bold text-neutral-900 dark:text-white">
                {submittedReceipt.id}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-500">Status</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Received by HR Team
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-500">Expected Reply</span>
              <span className="font-medium text-neutral-900 dark:text-white">
                Within 48 business hours
              </span>
            </div>
          </div>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            — <strong>HR &amp; Talent Acquisition Team, VaidexTech</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <Button variant="outline" size="md" className="flex-1" asChild>
              <Link href="/careers">Browse Other Roles</Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => {
                setSubmittedReceipt(null);
                setStatus(null);
              }}
            >
              Apply Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="apply"
      className="rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 shadow-xl shadow-neutral-950/5"
    >
      {/* Premium Accent Card Header */}
      <div className="px-6 py-5 bg-gradient-to-r from-[#0F172A] to-[#1E1B4B] text-white">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" />
            Fast-Track Application
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-semibold text-slate-200">
            ~2 min
          </span>
        </div>
        <h2 className="text-lg font-bold leading-snug">Apply for this Role</h2>
        <p className="text-xs text-slate-300 mt-1">
          No lengthy forms — just your work, profile link, and a short note.
        </p>
      </div>

      <div className="p-6 space-y-4">
        {status && (
          <div
            className={
              status.type === 'success'
                ? 'p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5'
                : 'p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-200 flex items-start gap-2.5'
            }
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={e => setWebsite(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Experience *
              </label>
              <input
                type="text"
                required
                value={experience}
                onChange={e => setExperience(e.target.value)}
                placeholder="e.g. 2.5 years"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Resume / GitHub / LinkedIn URL *
            </label>
            <div className="relative">
              <Link2 className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                required
                value={portfolioUrl}
                onChange={e => setPortfolioUrl(e.target.value)}
                placeholder="https://github.com/you or Google Drive resume link"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Relevant Work &amp; Why VaidexTech? *
            </label>
            <textarea
              rows={4}
              required
              value={coverNote}
              onChange={e => setCoverNote(e.target.value)}
              placeholder="Share a system or project you've shipped that you're proud of, and why this role excites you..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent leading-relaxed"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting Application...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Application
              </>
            )}
          </Button>

          <p className="text-[11px] text-neutral-500 text-center flex items-center justify-center gap-1.5 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            Reviewed directly by VaidexTech founders • 100% confidential
          </p>
        </form>
      </div>
    </div>
  );
}
