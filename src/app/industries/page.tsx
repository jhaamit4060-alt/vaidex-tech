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
  title: 'Industries',
  description: 'Explore our industry-specific solutions for healthcare, hospitality, education, retail & e-commerce, real estate, and professional services.',
  canonical: '/industries',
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