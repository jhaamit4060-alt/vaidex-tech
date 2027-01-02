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
  title: 'Leadify CRM & Business Software Products',
  description:
    'Discover Leadify CRM for WhatsApp lead automation, Kyra GST ERP, Mindora, and custom business products engineered to cut manual work and SaaS costs.',
  canonical: '/products',
  keywords: [
    'Leadify CRM',
    'WhatsApp lead management CRM',
    'GST billing ERP India',
    'Mindora wellness platform',
    'custom business software products',
  ],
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