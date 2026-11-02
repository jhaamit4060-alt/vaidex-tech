import type { NavigationItem } from '@/types';

export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Products', href: '/products' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Industries', href: '/industries' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerNavigation = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Solutions', href: '/solutions' },
    { label: 'Products', href: '/products' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Industries', href: '/industries' },
    { label: 'Contact', href: '/contact' },
  ],
  solutions: [
    { label: 'Business Automation & CRM', href: '/solutions#business-automation' },
    { label: 'Custom Software & SaaS', href: '/solutions#custom-software' },
    { label: 'Website & E-commerce', href: '/solutions#website-ecommerce' },
    { label: 'AI-Powered Solutions', href: '/solutions#ai-solutions' },
  ],
  products: [
    { label: 'Leadify CRM', href: '/products#leadify' },
    { label: 'Upcoming Products', href: '/products#upcoming' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  social: [
    { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { platform: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    { platform: 'GitHub', url: 'https://github.com', icon: 'github' },
    { platform: 'Email', url: 'mailto:hello@company.com', icon: 'mail' },
  ],
};