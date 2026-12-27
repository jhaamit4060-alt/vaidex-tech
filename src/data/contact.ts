import { siteConfig } from '@/config/site';

export interface CompanyContact {
  email: string;
  phone: string;
  locationText: string;
  workingModel: string;
  businessHours: string;
  socialLinks: {
    platform: string;
    url: string;
    icon: string;
  }[];
}

export const companyContact: CompanyContact = {
  email: siteConfig.email,
  phone: siteConfig.phone,
  locationText: siteConfig.location,
  workingModel: siteConfig.workingModel,
  businessHours: siteConfig.workingHours,
  socialLinks: [
    { platform: 'LinkedIn', url: siteConfig.socialLinks.linkedin, icon: 'linkedin' },
    { platform: 'Twitter', url: siteConfig.socialLinks.twitter, icon: 'twitter' },
    { platform: 'GitHub', url: siteConfig.socialLinks.github, icon: 'github' },
    { platform: 'Email', url: `mailto:${siteConfig.email}`, icon: 'mail' },
  ],
};

export interface ContactCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  primary: string;
  secondary: string;
  href?: string;
  hrefLabel?: string;
}