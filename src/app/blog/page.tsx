import type { Metadata } from 'next';
import { getPublishedPosts } from '@/lib/blog';
import {
  generateMetadata as buildSeoMetadata,
  siteConfig,
  generateCollectionPageSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { BlogListClient } from '@/components/blog/BlogListClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildSeoMetadata({
  title: 'Custom CRM, AI & Software Engineering Blog',
  description:
    'Practical guides on custom CRM architecture, WhatsApp Business API automation, AI agents, GST ERP design, and cutting recurring per-seat SaaS costs.',
  canonical: '/blog',
  keywords: [
    'custom CRM architecture blog',
    'WhatsApp Cloud API guide',
    'AI workflow automation tutorials',
    'GST ERP engineering India',
  ],
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const structuredData = [
    generateCollectionPageSchema({
      name: `Engineering Blog & Insights — ${siteConfig.name}`,
      description:
        'Technical deep-dives on custom CRM architecture, AI workflow automation, GST billing systems, and eliminating per-seat SaaS costs.',
      url: `${siteConfig.url}/blog`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Blog', url: `${siteConfig.url}/blog` },
    ]),
  ];

  return (
    <div className="bg-white dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="relative pt-28 pb-14 lg:pt-36 lg:pb-20 border-b border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-transparent to-purple-500/8"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-5">
            Engineering Insights
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white mb-5">
            Build Notes &amp; <span className="gradient-text">Architecture</span>
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Practical engineering guides on custom CRMs, WhatsApp Cloud API automation, AI agents, and high-conversion web systems.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={posts} />
        </div>
      </section>
    </div>
  );
}
