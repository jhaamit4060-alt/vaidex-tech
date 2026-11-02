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
  email: 'hello@techvantage.io',
  phone: '+91 80 1234 5678',
  locationText: 'Remote-first, India-wide',
  workingModel: 'Remote-first collaboration with meetings arranged by appointment.',
  businessHours: 'Mon–Fri, 9AM–6PM IST',
  socialLinks: [
    { platform: 'LinkedIn', url: 'https://linkedin.com/company/techvantage', icon: 'linkedin' },
    { platform: 'Twitter', url: 'https://twitter.com/techvantage', icon: 'twitter' },
    { platform: 'GitHub', url: 'https://github.com/techvantage', icon: 'github' },
    { platform: 'Email', url: 'mailto:hello@techvantage.io', icon: 'mail' },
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