import { Metadata } from 'next';
import { AboutPage } from '@/app/about/AboutPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'About Us',
  description: 'Learn about TechVantage Solutions — our mission, vision, values, development philosophy, and the team behind our technology solutions.',
  canonical: '/about',
});

export default function AboutLayout() {
  return <AboutPage />;
}