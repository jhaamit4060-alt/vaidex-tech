import { Metadata } from 'next';
import { ContactPage } from '@/app/contact/ContactPage';
import {
  generateMetadata,
  siteConfig,
  generateContactPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Start Your Project — Free Architecture Call',
  description:
    'Talk to VaidexTech engineers about your custom CRM, software, or AI automation project. Get a transparent scope, timeline, and estimate within 24 hours.',
  canonical: '/contact',
  keywords: [
    'hire custom software developers India',
    'custom CRM quote',
    'book software architecture call',
    'contact VaidexTech',
  ],
});

export default function ContactLayout() {
  const structuredData = [
    generateContactPageSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Contact Us', url: `${siteConfig.url}/contact` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ContactPage />
    </>
  );
}