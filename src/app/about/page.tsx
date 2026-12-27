import { Metadata } from 'next';
import { AboutPage } from '@/app/about/AboutPage';
import {
  generateMetadata,
  siteConfig,
  generateAboutPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'About Us',
  description: 'Learn about VaidexTech — our mission, vision, values, development philosophy, and the team behind our technology solutions.',
  canonical: '/about',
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