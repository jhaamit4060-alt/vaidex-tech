import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createPost, getAllPosts, getPublishedPosts } from '@/lib/blog';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { revalidateSiteContent } from '@/lib/revalidate';

const createPostSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  slug: z.string().max(200).optional(),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters').max(500),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  coverImage: z.string().max(500).optional(),
  category: z.string().min(2).max(60),
  tags: z.array(z.string()).optional(),
  author: z.string().max(100).optional(),
  status: z.enum(['draft', 'published']).optional(),
  featured: z.boolean().optional(),
  seoTitle: z.string().max(200).optional(),
  seoDescription: z.string().max(500).optional(),
});

export async function GET(request: NextRequest) {
  const includeAll = request.nextUrl.searchParams.get('all') === '1';
  if (includeAll) {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const posts = await getAllPosts();
    return NextResponse.json({ posts });
  }

  const posts = await getPublishedPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createPostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const post = await createPost(parsed.data);
    revalidateSiteContent({ blogSlug: post.slug });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to create post' },
      { status: 500 }
    );
  }
}
