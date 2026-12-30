import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { deletePost, getPostBySlug, updatePost } from '@/lib/blog';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { revalidateSiteContent } from '@/lib/revalidate';

const updatePostSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  slug: z.string().max(200).optional(),
  excerpt: z.string().min(10).max(500).optional(),
  content: z.string().min(20).optional(),
  coverImage: z.string().max(500).optional(),
  category: z.string().min(2).max(60).optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().max(100).optional(),
  status: z.enum(['draft', 'published']).optional(),
  featured: z.boolean().optional(),
  seoTitle: z.string().max(200).optional(),
  seoDescription: z.string().max(500).optional(),
});

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const isAdmin = await isAdminAuthenticated();
  const post = await getPostBySlug(slug, isAdmin);
  if (!post) {
    return NextResponse.json({ message: 'Post not found' }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { slug } = await params;
    const body = await request.json();
    const parsed = updatePostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Validation failed', errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await updatePost(slug, parsed.data);
    if (!updated) {
      return NextResponse.json({ message: 'Post not found' }, { status: 404 });
    }
    revalidateSiteContent({ blogSlug: updated.slug, previousBlogSlug: slug });
    return NextResponse.json({ post: updated });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to update post' },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await params;
  const deleted = await deletePost(slug);
  if (!deleted) {
    return NextResponse.json({ message: 'Post not found' }, { status: 404 });
  }
  revalidateSiteContent({ previousBlogSlug: slug });
  return NextResponse.json({ success: true });
}
