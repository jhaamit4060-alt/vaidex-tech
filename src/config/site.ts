export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  twitterHandle: string;
  email: string;
  phone: string;
  whatsapp: string;
  workingHours: string;
  workingModel: string;
  location: string;
  registeredOffice: string;
  socialLinks: {
    linkedin: string;
    github: string;
    twitter: string;
  };
  legal: {
    privacyPolicyUrl: string;
    termsOfServiceUrl: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'VaidexTech',
  tagline: 'Custom Software, CRM & AI Automation Built for Measurable ROI.',
  description: 'We engineer custom CRMs, business workflow automation, scalable SaaS platforms, and high-converting digital storefronts — with 100% code ownership and zero per-user SaaS tax.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vaidextech.com',
  twitterHandle: '@vaidextech',
  email: 'hello@vaidextech.com',
  phone: '+91 80 4568 2190',
  whatsapp: '+91 80 4568 2190',
  workingHours: 'Mon–Sat, 9:30 AM – 7:00 PM IST',
  workingModel: 'Founder-led, remote-first engineering across India & global timezones.',
  location: 'Remote-First • Pan-India Delivery',
  registeredOffice: 'India (Pan-India Remote Engineering Studio)',
  socialLinks: {
    linkedin: 'https://linkedin.com/company/vaidextech',
    github: 'https://github.com/vaidextech',
    twitter: 'https://twitter.com/vaidextech',
  },
  legal: {
    privacyPolicyUrl: '/privacy-policy',
    termsOfServiceUrl: '/terms',
  },
};

export const contactCardConfig = [
  {
    id: 'email',
    title: 'Email Us',
    primary: siteConfig.email,
    secondary: 'We typically respond within 24 hours.',
    href: `mailto:${siteConfig.email}`,
    hrefLabel: 'Send Email',
    icon: 'mail',
  },
  {
    id: 'phone',
    title: 'Call Us',
    primary: siteConfig.phone,
    secondary: siteConfig.workingHours,
    href: `tel:${siteConfig.phone.replace(/\s+/g, '')}`,
    hrefLabel: 'Call Now',
    icon: 'phone',
  },
  {
    id: 'working-model',
    title: 'Working Model',
    primary: siteConfig.location,
    secondary: siteConfig.workingModel,
    href: '#',
    hrefLabel: null,
    icon: 'globe',
  },
] as const;

export const processSteps = [
  {
    number: '01',
    title: 'Enquiry Review',
    description: 'We review your requirements and understand your initial needs.',
  },
  {
    number: '02',
    title: 'Discovery Discussion',
    description: 'We arrange an initial discussion to understand your project in more detail.',
  },
  {
    number: '03',
    title: 'Proposal & Planning',
    description: 'We prepare an appropriate solution proposal with scope and estimated pricing.',
  },
  {
    number: '04',
    title: 'Project Kickoff',
    description: 'Once approved, we begin with a structured project plan.',
  },
] as const;