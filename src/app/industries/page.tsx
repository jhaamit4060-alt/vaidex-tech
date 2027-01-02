import { Metadata } from 'next';
import { IndustriesPage } from '@/app/industries/IndustriesPage';
import {
  generateMetadata,
  siteConfig,
  generateIndustriesSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { industries } from '@/data/industries';

export const metadata: Metadata = generateMetadata({
  title: 'Industry Software — Healthcare, Retail & ERP',
  description:
    'Tailored CRM, booking, GST billing, and AI automation for healthcare clinics, hotels, education institutes, retail e-commerce, and real estate teams.',
  canonical: '/industries',
  keywords: [
    'healthcare clinic management software',
    'hotel booking and hospitality software',
    'education institute CRM',
    'retail e-commerce automation',
    'real estate lead CRM India',
  ],
});

export default function IndustriesLayout() {
  const structuredData = [
    generateIndustriesSchema(industries),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Industries', url: `${siteConfig.url}/industries` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <IndustriesPage />
    </>
  );
}