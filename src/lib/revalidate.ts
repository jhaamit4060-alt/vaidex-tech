import { revalidatePath } from 'next/cache';

export function revalidateSiteContent(options?: {
  blogSlug?: string;
  previousBlogSlug?: string;
  jobSlug?: string;
  previousJobSlug?: string;
}) {
  // Always refresh LLM discovery files and sitemap
  revalidatePath('/llms.txt');
  revalidatePath('/llms-full.txt');
  revalidatePath('/sitemap.xml');

  // Refresh blog pages when blog content changes
  if (options?.blogSlug || options?.previousBlogSlug) {
    revalidatePath('/blog');
    if (options.blogSlug) revalidatePath(`/blog/${options.blogSlug}`);
    if (options.previousBlogSlug && options.previousBlogSlug !== options.blogSlug) {
      revalidatePath(`/blog/${options.previousBlogSlug}`);
    }
  }

  // Refresh careers pages when job postings change
  if (options?.jobSlug || options?.previousJobSlug) {
    revalidatePath('/careers');
    if (options.jobSlug) revalidatePath(`/careers/${options.jobSlug}`);
    if (options.previousJobSlug && options.previousJobSlug !== options.jobSlug) {
      revalidatePath(`/careers/${options.previousJobSlug}`);
    }
  }
}
