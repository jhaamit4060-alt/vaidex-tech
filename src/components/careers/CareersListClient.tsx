'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { JobPosting } from '@/types';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  Sparkles,
  Building2,
  IndianRupee,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function CareersListClient({ jobs }: { jobs: JobPosting[] }) {
  const [query, setQuery] = useState('');
  const [activeDepartment, setActiveDepartment] = useState('All');
  const [activeWorkMode, setActiveWorkMode] = useState('All');

  const departments = useMemo(() => {
    const depts = Array.from(new Set(jobs.map(j => j.department)));
    return ['All', ...depts];
  }, [jobs]);

  const workModes = ['All', 'Remote', 'Hybrid', 'On-site'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(job => {
      const matchesDept = activeDepartment === 'All' || job.department === activeDepartment;
      const matchesMode = activeWorkMode === 'All' || job.workMode === activeWorkMode;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.skills.some(s => s.toLowerCase().includes(q));
      return matchesDept && matchesMode && matchesQuery;
    });
  }, [jobs, query, activeDepartment, activeWorkMode]);

  return (
    <div className="space-y-8">
      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {departments.map(dept => (
            <button
              key={dept}
              type="button"
              onClick={() => setActiveDepartment(dept)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                activeDepartment === dept
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-950/30'
              )}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            {workModes.map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => setActiveWorkMode(mode)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                  activeWorkMode === mode
                    ? 'bg-white dark:bg-neutral-800 text-brand-600 dark:text-brand-400 shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                )}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search roles or skills..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-neutral-500 dark:text-neutral-400">
        <span>
          Showing <strong className="text-neutral-900 dark:text-white">{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'open role' : 'open roles'}
        </span>
      </div>

      {/* Job Cards */}
      {filtered.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
          <Briefcase className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
          <p className="text-lg font-semibold text-neutral-900 dark:text-white">
            No matching openings right now
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-md mx-auto">
            Try adjusting your filters, or send us your profile directly — we&apos;re always excited to meet strong builders.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((job, idx) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="group rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-500/50 hover:shadow-lg transition-all p-6 sm:p-7"
            >
              <Link href={`/careers/${job.slug}`} className="block">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-semibold">
                        <Building2 className="w-3 h-3" />
                        {job.department}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">
                        {job.workMode}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">
                        {job.employmentType}
                      </span>
                      {job.featured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-semibold">
                          <Sparkles className="w-3 h-3" />
                          Priority Hiring
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {job.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
                      {job.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-neutral-400" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-neutral-400" />
                        {job.experience}
                      </span>
                      {job.salaryRange && (
                        <span className="inline-flex items-center gap-1 text-neutral-700 dark:text-neutral-300 font-medium">
                          <IndianRupee className="w-3.5 h-3.5 text-brand-500" />
                          {job.salaryRange.replace(/^₹/, '')}
                        </span>
                      )}
                    </div>

                    {job.skills.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-2">
                        {job.skills.slice(0, 6).map(skill => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center lg:justify-end shrink-0">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold group-hover:bg-brand-700 transition-colors">
                      View Role &amp; Apply
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
