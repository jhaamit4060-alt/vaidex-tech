import { Metadata } from 'next';
import { ProductsPage } from '@/app/products/ProductsPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Products',
  description: 'Discover our own products including Leadify CRM for lead management and business workflow automation, plus upcoming SaaS products in development.',
  canonical: '/products',
});

export default function ProductsLayout() {
  return <ProductsPage />;
}