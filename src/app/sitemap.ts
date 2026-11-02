import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    '',
    '/solutions',
    '/products',
    '/portfolio',
    '/industries',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const solutionPages = [
    '/solutions#business-automation',
    '/solutions#custom-software',
    '/solutions#website-ecommerce',
    '/solutions#ai-solutions',
  ].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const industryPages = [
    '/industries#healthcare',
    '/industries#hospitality',
    '/industries#education',
    '/industries#retail-ecommerce',
    '/industries#real-estate',
    '/industries#professional-services',
  ].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...solutionPages, ...industryPages];
}