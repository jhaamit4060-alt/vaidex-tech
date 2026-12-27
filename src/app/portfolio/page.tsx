import { Metadata } from 'next';
import { PortfolioPage } from '@/app/portfolio/PortfolioPage';
import {
  generateMetadata,
  siteConfig,
  generateCollectionPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Portfolio',
  description: 'Explore our selected client projects and internal products across healthcare, hospitality, education, e-commerce, and technology sectors.',
  canonical: '/portfolio',
});

export default function PortfolioLayout() {
  const structuredData = [
    generateCollectionPageSchema({
      name: `Portfolio — ${siteConfig.name}`,
      description: 'Selected client case studies and live software deployments across healthcare, hospitality, education, e-commerce, and ERP.',
      url: `${siteConfig.url}/portfolio`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Portfolio', url: `${siteConfig.url}/portfolio` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PortfolioPage />
    </>
  );
}