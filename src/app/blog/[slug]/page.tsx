import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getPostBySlug, getPublishedPosts } from '@/lib/blog';
import {
  generateMetadata as buildSeoMetadata,
  siteConfig,
  generateBlogPostSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Clock, Calendar, User, Tag } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return buildSeoMetadata({
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      noIndex: true,
    });
  }

  const resolvedTitle = post.seoTitle || post.title;
  const resolvedDescription = post.seoDescription || post.excerpt;

  return buildSeoMetadata({
    title: resolvedTitle,
    description: resolvedDescription,
    canonical: `/blog/${post.slug}`,
    ogTitle: resolvedTitle,
    ogDescription: resolvedDescription,
    ogImage: post.coverImage || siteConfig.ogImage,
    ogType: 'article',
    publishedTime: post.createdAt,
    modifiedTime: post.updatedAt,
    authors: [post.author],
    section: post.category,
    tags: post.tags,
    keywords: [post.category, ...post.tags],
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const allPublished = await getPublishedPosts();
  const related = allPublished.filter(p => p.slug !== post.slug).slice(0, 2);

  const structuredData = [
    generateBlogPostSchema(post),
    generateBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Blog', url: `${siteConfig.url}/blog` },
      { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
    ]),
  ];

  return (
    <article className="bg-white dark:bg-neutral-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="pt-28 pb-12 lg:pt-36 lg:pb-16 border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs mb-5">
            <span className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-semibold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.createdAt).toLocaleDateString('en-IN', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12] mb-6">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </header>

      {post.coverImage && (
        <div className="py-8 lg:py-12 bg-neutral-50/70 dark:bg-neutral-900/30 border-b border-neutral-200 dark:border-neutral-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-lg">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          </div>
        </div>
      )}

      <div className="py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MarkdownRenderer content={post.content} />

          {post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-neutral-400 mr-1" />
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA Banner */}
          <div className="mt-14 p-8 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                Want to build a custom system for your business?
              </h2>
              <p className="text-sm sm:text-base text-white/85">
                Talk to our engineering team — 100% code ownership, ₹0 per-user SaaS tax.
              </p>
            </div>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-brand-700 hover:bg-neutral-100 shrink-0 gap-2"
              asChild
            >
              <Link href="/contact">
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="py-14 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6">
              More from VaidexTech Engineering
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map(item => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-brand-500/50 transition-colors"
                >
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                    {item.category} • {item.readingTime}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-2 mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
