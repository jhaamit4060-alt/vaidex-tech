import { Metadata } from 'next';
import { ContactPage } from '@/app/contact/ContactPage';
import {
  generateMetadata,
  siteConfig,
  generateContactPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Contact Us',
  description: 'Get in touch with VaidexTech. Discuss your project, request a quote, or learn more about our services.',
  canonical: '/contact',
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