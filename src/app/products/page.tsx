import { Metadata } from 'next';
import { ProductsPage } from '@/app/products/ProductsPage';
import {
  generateMetadata,
  siteConfig,
  generateProductListSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { products } from '@/data/products';

export const metadata: Metadata = generateMetadata({
  title: 'Products',
  description: 'Discover our own products including Leadify CRM for lead management and business workflow automation, plus upcoming SaaS products in development.',
  canonical: '/products',
});

export default function ProductsLayout() {
  const structuredData = [
    generateProductListSchema(products),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Products', url: `${siteConfig.url}/products` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductsPage />
    </>
  );
}