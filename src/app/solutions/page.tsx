import { Metadata } from 'next';
import { SolutionsPage } from '@/app/solutions/SolutionsPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Solutions',
  description: 'Explore our four specialized divisions: Business Automation & CRM, Custom Software & SaaS Development, Website & E-commerce Solutions, and AI-Powered Business Solutions.',
  canonical: '/solutions',
});

export default function SolutionsLayout() {
  return <SolutionsPage />;
}