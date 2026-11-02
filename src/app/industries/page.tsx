import { Metadata } from 'next';
import { IndustriesPage } from '@/app/industries/IndustriesPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Industries',
  description: 'Explore our industry-specific solutions for healthcare, hospitality, education, retail & e-commerce, real estate, and professional services.',
  canonical: '/industries',
});

export default function IndustriesLayout() {
  return <IndustriesPage />;
}