import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';
import { projects } from '@/data/projects';
import { getPublishedPosts } from '@/lib/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const staticPages = [
    '',
    '/solutions',
    '/products',
    '/portfolio',
    '/blog',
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

  const caseStudyPages = projects.map(project => ({
    url: `${baseUrl}/portfolio/${project.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const publishedPosts = await getPublishedPosts();
  const blogPages = publishedPosts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticPages, ...caseStudyPages, ...blogPages];
}
