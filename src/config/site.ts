export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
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
  name: 'TechVantage Solutions',
  tagline: 'Technology That Moves Your Business Forward.',
  description: 'We design and build intelligent software, business automation systems and digital experiences that help ambitious businesses simplify operations and accelerate growth.',
  email: 'hello@techvantage.io',
  phone: '+91 80 1234 5678',
  whatsapp: '+91 98765 43210',
  workingHours: 'Mon–Fri, 9AM–6PM IST',
  workingModel: 'Remote-first collaboration with meetings arranged by appointment.',
  location: 'Remote-first, India-wide',
  registeredOffice: 'Bihar, India',
  socialLinks: {
    linkedin: 'https://linkedin.com/company/techvantage',
    github: 'https://github.com/techvantage',
    twitter: 'https://twitter.com/techvantage',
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