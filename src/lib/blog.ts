import fs from 'node:fs/promises';
import path from 'node:path';
import type { BlogPost } from '@/types';
import { getMongoDb, isMongoConfigured, stripMongoId } from '@/lib/mongodb';

const BLOG_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'blog-posts.json');
const BLOG_COLLECTION = 'blog_posts';

let blogSeedChecked = false;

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

async function getBlogCollection() {
  if (!isMongoConfigured()) return null;
  const db = await getMongoDb();
  if (!db) return null;
  const col = db.collection<BlogPost>(BLOG_COLLECTION);

  if (!blogSeedChecked) {
    blogSeedChecked = true;
    const count = await col.estimatedDocumentCount();
    if (count === 0) {
      const seedPosts = await readPostsFile();
      if (seedPosts.length > 0) {
        await col.insertMany(seedPosts).catch(() => undefined);
      }
    }
  }
  return col;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const col = await getBlogCollection();
  if (col) {
    const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
    return docs.map(d => stripMongoId<BlogPost>(d));
  }

  const posts = await readPostsFile();
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const col = await getBlogCollection();
  if (col) {
    const docs = await col.find({ status: 'published' }).sort({ createdAt: -1 }).toArray();
    return docs.map(d => stripMongoId<BlogPost>(d));
  }

  const posts = await getAllPosts();
  return posts.filter(p => p.status === 'published');
}

export async function getPostBySlug(slug: string, includeDrafts = false): Promise<BlogPost | null> {
  const col = await getBlogCollection();
  if (col) {
    const query = includeDrafts ? { slug } : { slug, status: 'published' as const };
    const doc = await col.findOne(query);
    return doc ? stripMongoId<BlogPost>(doc) : null;
  }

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
  const baseSlug = slugify(input.slug || input.title) || `post-${Date.now()}`;
  const now = new Date().toISOString();

  const col = await getBlogCollection();
  if (col) {
    let finalSlug = baseSlug;
    let counter = 2;
    while (await col.findOne({ slug: finalSlug }, { projection: { _id: 1 } })) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      slug: finalSlug,
      title: input.title.trim(),
      excerpt: input.excerpt.trim(),
      content: input.content,
      coverImage: input.coverImage?.trim() || '/images/software-development.png',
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

    await col.insertOne(newPost);
    return newPost;
  }

  const posts = await readPostsFile();
  let finalSlug = baseSlug;
  let counter = 2;
  while (posts.some(p => p.slug === finalSlug)) {
    finalSlug = `${baseSlug}-${counter}`;
    counter++;
  }

  const newPost: BlogPost = {
    id: `post-${Date.now()}`,
    slug: finalSlug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content,
    coverImage: input.coverImage?.trim() || '/images/software-development.png',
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
  const col = await getBlogCollection();
  if (col) {
    const existingDoc = await col.findOne({ slug });
    if (!existingDoc) return null;
    const existing = stripMongoId<BlogPost>(existingDoc);

    const nextContent = updates.content !== undefined ? updates.content : existing.content;
    const nextSlug =
      updates.slug && slugify(updates.slug) && slugify(updates.slug) !== existing.slug
        ? slugify(updates.slug)
        : existing.slug;

    if (nextSlug !== existing.slug) {
      const duplicate = await col.findOne({ slug: nextSlug }, { projection: { _id: 1 } });
      if (duplicate) {
        throw new Error('A post with this slug already exists.');
      }
    }

    const updated: BlogPost = {
      ...existing,
      ...updates,
      slug: nextSlug,
      title: updates.title !== undefined ? updates.title.trim() : existing.title,
      excerpt: updates.excerpt !== undefined ? updates.excerpt.trim() : existing.excerpt,
      content: nextContent,
      readingTime: calculateReadingTime(nextContent),
      seoTitle:
        updates.seoTitle !== undefined
          ? updates.seoTitle.trim() || (updates.title ?? existing.title).trim()
          : existing.seoTitle,
      seoDescription:
        updates.seoDescription !== undefined
          ? updates.seoDescription.trim() || (updates.excerpt ?? existing.excerpt).trim()
          : existing.seoDescription,
      updatedAt: new Date().toISOString(),
    };

    await col.replaceOne({ slug }, updated);
    return updated;
  }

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
  const col = await getBlogCollection();
  if (col) {
    const res = await col.deleteOne({ slug });
    return res.deletedCount > 0;
  }

  const posts = await readPostsFile();
  const filtered = posts.filter(p => p.slug !== slug);
  if (filtered.length === posts.length) return false;
  await writePostsFile(filtered);
  return true;
}
