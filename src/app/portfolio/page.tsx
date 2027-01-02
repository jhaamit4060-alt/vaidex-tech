import { Metadata } from 'next';
import { PortfolioPage } from '@/app/portfolio/PortfolioPage';
import {
  generateMetadata,
  siteConfig,
  generateCollectionPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Client Case Studies & Live Software Portfolio',
  description:
    'See 12+ live production systems we built across healthcare, hospitality, education, retail, and ERP — real client problems solved with measurable results.',
  canonical: '/portfolio',
  keywords: [
    'software development case studies',
    'custom CRM portfolio',
    'Next.js production projects',
    'ERP and e-commerce case studies India',
  ],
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