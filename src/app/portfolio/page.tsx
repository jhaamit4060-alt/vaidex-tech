import { Metadata } from 'next';
import { PortfolioPage } from '@/app/portfolio/PortfolioPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Portfolio',
  description: 'Explore our selected client projects and internal products across healthcare, hospitality, education, e-commerce, and technology sectors.',
  canonical: '/portfolio',
});

export default function PortfolioLayout() {
  return <PortfolioPage />;
}