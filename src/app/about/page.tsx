import { Metadata } from 'next';
import { AboutPage } from '@/app/about/AboutPage';
import {
  generateMetadata,
  siteConfig,
  generateAboutPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'About Us — Founder-Led Software & AI Studio',
  description:
    'Meet VaidexTech: a founder-led Indian engineering studio building custom CRMs, SaaS, and AI automation with Day-1 GitHub access and a 90-day warranty.',
  canonical: '/about',
  keywords: [
    'about VaidexTech',
    'Indian custom software studio',
    'founder-led engineering team',
    '100% code ownership software agency',
  ],
});

export default function AboutLayout() {
  const structuredData = [
    generateAboutPageSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'About Us', url: `${siteConfig.url}/about` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <AboutPage />
    </>
  );
}