import fs from 'node:fs/promises';
import path from 'node:path';
import type { BlogPost } from '@/types';

const BLOG_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'blog-posts.json');

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function calculateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

async function readPostsFile(): Promise<BlogPost[]> {
  try {
    const raw = await fs.readFile(BLOG_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writePostsFile(posts: BlogPost[]): Promise<void> {
  await fs.writeFile(BLOG_FILE_PATH, JSON.stringify(posts, null, 2) + '\n', 'utf-8');
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await readPostsFile();
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter(p => p.status === 'published');
}

export async function getPostBySlug(slug: string, includeDrafts = false): Promise<BlogPost | null> {
  const posts = await readPostsFile();
  const post = posts.find(p => p.slug === slug);
  if (!post) return null;
  if (!includeDrafts && post.status !== 'published') return null;
  return post;
}

export interface CreateBlogPostInput {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  tags?: string[];
  author?: string;
  status?: 'draft' | 'published';
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export async function createPost(input: CreateBlogPostInput): Promise<BlogPost> {
  const posts = await readPostsFile();
  const baseSlug = slugify(input.slug || input.title) || `post-${Date.now()}`;
  let finalSlug = baseSlug;
  let counter = 2;
  while (posts.some(p => p.slug === finalSlug)) {
    finalSlug = `${baseSlug}-${counter}`;
    counter++;
  }

  const now = new Date().toISOString();
  const newPost: BlogPost = {
    id: `post-${Date.now()}`,
    slug: finalSlug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content,
    coverImage: input.coverImage?.trim() || '/images/Software Developement.png',
    category: input.category.trim() || 'Engineering',
    tags: input.tags || [],
    author: input.author?.trim() || 'VaidexTech Engineering',
    readingTime: calculateReadingTime(input.content),
    status: input.status || 'draft',
    featured: Boolean(input.featured),
    seoTitle: input.seoTitle?.trim() || input.title.trim(),
    seoDescription: input.seoDescription?.trim() || input.excerpt.trim(),
    createdAt: now,
    updatedAt: now,
  };

  posts.unshift(newPost);
  await writePostsFile(posts);
  return newPost;
}

export async function updatePost(
  slug: string,
  updates: Partial<CreateBlogPostInput>
): Promise<BlogPost | null> {
  const posts = await readPostsFile();
  const index = posts.findIndex(p => p.slug === slug);
  if (index === -1) return null;

  const existing = posts[index];
  const nextContent = updates.content !== undefined ? updates.content : existing.content;
  const nextSlug =
    updates.slug && slugify(updates.slug) && slugify(updates.slug) !== existing.slug
      ? slugify(updates.slug)
      : existing.slug;

  if (nextSlug !== existing.slug && posts.some((p, i) => i !== index && p.slug === nextSlug)) {
    throw new Error('A post with this slug already exists.');
  }

  const updated: BlogPost = {
    ...existing,
    ...updates,
    slug: nextSlug,
    title: updates.title !== undefined ? updates.title.trim() : existing.title,
    excerpt: updates.excerpt !== undefined ? updates.excerpt.trim() : existing.excerpt,
    content: nextContent,
    readingTime: calculateReadingTime(nextContent),
    updatedAt: new Date().toISOString(),
  };

  posts[index] = updated;
  await writePostsFile(posts);
  return updated;
}

export async function deletePost(slug: string): Promise<boolean> {
  const posts = await readPostsFile();
  const filtered = posts.filter(p => p.slug !== slug);
  if (filtered.length === posts.length) return false;
  await writePostsFile(filtered);
  return true;
}
