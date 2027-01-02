import { Metadata } from 'next';
import { SolutionsPage } from '@/app/solutions/SolutionsPage';
import {
  generateMetadata,
  siteConfig,
  generateServicesCatalogSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { serviceDivisions } from '@/data/services';

export const metadata: Metadata = generateMetadata({
  title: 'Custom CRM, Software & AI Automation Solutions',
  description:
    'Explore our 4 engineering divisions: custom CRMs & WhatsApp automation, SaaS & ERP systems, high-converting web & e-commerce, and AI agents built for ROI.',
  canonical: '/solutions',
  keywords: [
    'custom CRM development',
    'business workflow automation',
    'custom SaaS development',
    'WhatsApp Business Cloud API',
    'AI agents for business',
    'e-commerce development India',
  ],
});

export default function SolutionsLayout() {
  const structuredData = [
    generateServicesCatalogSchema(serviceDivisions),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Solutions', url: `${siteConfig.url}/solutions` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SolutionsPage />
    </>
  );
}