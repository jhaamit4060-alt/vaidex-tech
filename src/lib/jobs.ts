import fs from 'node:fs/promises';
import path from 'node:path';
import type { EmploymentType, JobApplication, JobPosting, JobStatus, WorkMode } from '@/types';
import { slugify } from '@/lib/blog';

const JOBS_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'jobs.json');
const APPLICATIONS_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'job-applications.json');

async function readJobsFile(): Promise<JobPosting[]> {
  try {
    const raw = await fs.readFile(JOBS_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeJobsFile(jobs: JobPosting[]): Promise<void> {
  await fs.writeFile(JOBS_FILE_PATH, JSON.stringify(jobs, null, 2) + '\n', 'utf-8');
}

async function readApplicationsFile(): Promise<JobApplication[]> {
  try {
    const raw = await fs.readFile(APPLICATIONS_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeApplicationsFile(apps: JobApplication[]): Promise<void> {
  await fs.writeFile(APPLICATIONS_FILE_PATH, JSON.stringify(apps, null, 2) + '\n', 'utf-8');
}

export async function getAllJobs(): Promise<JobPosting[]> {
  const jobs = await readJobsFile();
  return jobs.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export async function getOpenJobs(): Promise<JobPosting[]> {
  const jobs = await getAllJobs();
  return jobs.filter(j => j.status === 'open');
}

export async function getJobBySlug(slug: string, includeAll = false): Promise<JobPosting | null> {
  const jobs = await readJobsFile();
  const job = jobs.find(j => j.slug === slug);
  if (!job) return null;
  if (!includeAll && job.status !== 'open') return null;
  return job;
}

export interface CreateJobInput {
  title: string;
  slug?: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experience: string;
  salaryRange?: string;
  summary: string;
  description: string;
  skills?: string[];
  applyUrl?: string;
  status?: JobStatus;
  featured?: boolean;
}

export async function createJob(input: CreateJobInput): Promise<JobPosting> {
  const jobs = await readJobsFile();
  const baseSlug = slugify(input.slug || input.title) || `job-${Date.now()}`;
  let finalSlug = baseSlug;
  let counter = 2;
  while (jobs.some(j => j.slug === finalSlug)) {
    finalSlug = `${baseSlug}-${counter}`;
    counter++;
  }

  const now = new Date().toISOString();
  const newJob: JobPosting = {
    id: `job-${Date.now()}`,
    slug: finalSlug,
    title: input.title.trim(),
    department: input.department.trim() || 'Engineering',
    location: input.location.trim() || 'Remote (India)',
    workMode: input.workMode || 'Remote',
    employmentType: input.employmentType || 'Full-time',
    experience: input.experience.trim() || '1–3 years',
    salaryRange: input.salaryRange?.trim() || undefined,
    summary: input.summary.trim(),
    description: input.description,
    skills: (input.skills || []).map(s => s.trim()).filter(Boolean),
    applyUrl: input.applyUrl?.trim() || undefined,
    status: input.status || 'open',
    featured: Boolean(input.featured),
    createdAt: now,
    updatedAt: now,
  };

  jobs.unshift(newJob);
  await writeJobsFile(jobs);
  return newJob;
}

export async function updateJob(
  slug: string,
  updates: Partial<CreateJobInput>
): Promise<JobPosting | null> {
  const jobs = await readJobsFile();
  const index = jobs.findIndex(j => j.slug === slug);
  if (index === -1) return null;

  const existing = jobs[index];
  const nextSlug =
    updates.slug && slugify(updates.slug) && slugify(updates.slug) !== existing.slug
      ? slugify(updates.slug)
      : existing.slug;

  if (nextSlug !== existing.slug && jobs.some((j, i) => i !== index && j.slug === nextSlug)) {
    throw new Error('A job posting with this slug already exists.');
  }

  const updated: JobPosting = {
    ...existing,
    ...updates,
    slug: nextSlug,
    title: updates.title !== undefined ? updates.title.trim() : existing.title,
    department: updates.department !== undefined ? updates.department.trim() : existing.department,
    location: updates.location !== undefined ? updates.location.trim() : existing.location,
    experience: updates.experience !== undefined ? updates.experience.trim() : existing.experience,
    salaryRange:
      updates.salaryRange !== undefined ? updates.salaryRange.trim() || undefined : existing.salaryRange,
    summary: updates.summary !== undefined ? updates.summary.trim() : existing.summary,
    skills:
      updates.skills !== undefined
        ? updates.skills.map(s => s.trim()).filter(Boolean)
        : existing.skills,
    applyUrl:
      updates.applyUrl !== undefined ? updates.applyUrl.trim() || undefined : existing.applyUrl,
    updatedAt: new Date().toISOString(),
  };

  jobs[index] = updated;
  await writeJobsFile(jobs);
  return updated;
}

export async function deleteJob(slug: string): Promise<boolean> {
  const jobs = await readJobsFile();
  const filtered = jobs.filter(j => j.slug !== slug);
  if (filtered.length === jobs.length) return false;
  await writeJobsFile(filtered);
  return true;
}

export async function getAllJobApplications(): Promise<JobApplication[]> {
  const apps = await readApplicationsFile();
  return apps.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export interface CreateJobApplicationInput {
  jobSlug: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  experience: string;
  coverNote: string;
}

export async function createJobApplication(
  input: CreateJobApplicationInput
): Promise<JobApplication> {
  const apps = await readApplicationsFile();
  const application: JobApplication = {
    id: `app-${Date.now()}`,
    jobSlug: input.jobSlug,
    jobTitle: input.jobTitle,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    portfolioUrl: input.portfolioUrl.trim(),
    experience: input.experience.trim(),
    coverNote: input.coverNote.trim(),
    createdAt: new Date().toISOString(),
  };

  apps.unshift(application);
  await writeApplicationsFile(apps);
  return application;
}
