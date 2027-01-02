import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';
import { projects } from '@/data/projects';
import { getPublishedPosts } from '@/lib/blog';
import { getOpenJobs } from '@/lib/jobs';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/solutions', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/products', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/portfolio', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/industries', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'daily' },
    { path: '/careers', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.85, changeFrequency: 'monthly' },
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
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

  const openJobs = await getOpenJobs();
  const careerPages = openJobs.map(job => ({
    url: `${baseUrl}/careers/${job.slug}`,
    lastModified: new Date(job.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  return [...staticPages, ...caseStudyPages, ...blogPages, ...careerPages];
}
