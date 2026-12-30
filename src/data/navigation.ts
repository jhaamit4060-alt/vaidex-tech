import type { NavigationItem } from '@/types';
import { siteConfig } from '@/config/site';

export const navigationItems: NavigationItem[] = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Products', href: '/products' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Industries', href: '/industries' },
  { label: 'Company', href: '/company' },
];

export const footerNavigation = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Our Solutions', href: '/solutions' },
    { label: 'Products', href: '/products' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Engineering Blog', href: '/blog' },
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
    { label: 'Leadify CRM', href: '/products#leadify-crm' },
    { label: 'Kyra Billing & ERP', href: '/products#kyra-enterprises' },
    { label: 'Mindora Wellness', href: '/products#mindora' },
    { label: 'Upcoming Products', href: '/products#upcoming' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  social: [
    { platform: 'LinkedIn', url: siteConfig.socialLinks.linkedin, icon: 'linkedin' },
    { platform: 'Twitter', url: siteConfig.socialLinks.twitter, icon: 'twitter' },
    { platform: 'GitHub', url: siteConfig.socialLinks.github, icon: 'github' },
    { platform: 'Email', url: `mailto:${siteConfig.email}`, icon: 'mail' },
  ],
};