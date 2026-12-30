export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  benefits: string[];
  technologies: string[];
  useCases: string[];
  ctaText: string;
  ctaHref: string;
  features: ServiceFeature[];
  visualIdentity: {
    primaryColor: string;
    secondaryColor: string;
    gradient: string;
  };
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceDivision {
  id: string;
  number: string;
  title: string;
  description: string;
  services: Service[];
  heroImage?: string;
  visualIdentity: {
    primaryColor: string;
    secondaryColor: string;
    gradient: string;
  };
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: string;
  websiteUrl: string;
  githubUrl?: string;
  features: string[];
  technologies: string[];
  screenshots: string[];
  status: 'live' | 'coming-soon' | 'beta';
  logo?: string;
  heroImage?: string;
  productType?: 'internal' | 'client';
  accentColor?: string;
  accentGradient?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  challenge?: string;
  solution?: string;
  impact?: string;
  technologies: string[];
  thumbnail: string;
  images: string[];
  liveUrl?: string;
  caseStudyUrl?: string;
  isClientProject: boolean;
  clientName?: string;
  featured: boolean;
  year: string;
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  website?: string;
  industry: string;
  description?: string;
  projects: string[];
  featured: boolean;
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantServices: string[];
  useCases: string[];
  ctaText: string;
  ctaHref: string;
  icon: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  metric?: string;
  avatar?: string;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  linkedin?: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
  values: CompanyValue[];
  philosophy: string;
  address?: string;
  email?: string;
  phone?: string;
  social: SocialLink[];
}

export interface CompanyValue {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: 'summary_large_image' | 'summary' | 'player' | 'app';
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface ContactFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  budget: string;
  description: string;
}

export interface BudgetOption {
  value: string;
  label: string;
}

export interface IndustryOption {
  value: string;
  label: string;
}

export interface ServiceOption {
  value: string;
  label: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: string;
  status: 'draft' | 'published';
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type JobStatus = 'draft' | 'open' | 'closed';

export interface JobPosting {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experience: string;
  salaryRange?: string;
  summary: string;
  description: string;
  skills: string[];
  applyUrl?: string;
  status: JobStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  jobSlug: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  experience: string;
  coverNote: string;
  createdAt: string;
}