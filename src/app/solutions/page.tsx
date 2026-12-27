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
  title: 'Solutions',
  description: 'Explore our four specialized divisions: Business Automation & CRM, Custom Software & SaaS Development, Website & E-commerce Solutions, and AI-Powered Business Solutions.',
  canonical: '/solutions',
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