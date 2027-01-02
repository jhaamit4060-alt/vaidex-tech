'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/types';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Button } from '@/components/ui/Button';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminLoginScreen } from '@/components/admin/AdminLoginScreen';
import {
  Plus,
  Save,
  Trash2,
  Eye,
  Edit3,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorState {
  originalSlug: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string;
  author: string;
  status: 'draft' | 'published';
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
}

const EMPTY_EDITOR: EditorState = {
  originalSlug: null,
  title: '',
  slug: '',
  excerpt: '',
  content:
    '## Introduction\n\nWrite your article in **Markdown** here...\n\n### Key Takeaways\n- Point one\n- Point two\n',
  coverImage: '/images/software-development.png',
  category: 'Engineering',
  tags: 'Next.js, Architecture',
  author: 'VaidexTech Engineering',
  status: 'draft',
  featured: false,
  seoTitle: '',
  seoDescription: '',
};

function toSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminBlogPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editor, setEditor] = useState<EditorState>(EMPTY_EDITOR);
  const [slugTouched, setSlugTouched] = useState(false);
  const [viewMode, setViewMode] = useState<'write' | 'preview' | 'saved'>('saved');
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/blog?all=1');
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(r => r.json())
      .then(data => {
        setAuthenticated(Boolean(data.authenticated));
        setAuthChecked(true);
        if (data.authenticated) {
          loadPosts();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadPosts]);

  const stats = useMemo(() => {
    const published = posts.filter(p => p.status === 'published').length;
    const drafts = posts.filter(p => p.status === 'draft').length;
    const featured = posts.filter(p => p.featured).length;
    return { total: posts.length, published, drafts, featured };
  }, [posts]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Invalid password');
      } else {
        setAuthenticated(true);
        setPassword('');
        loadPosts();
      }
    } catch {
      setAuthError('Failed to sign in');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setPosts([]);
  };

  const startNewPost = () => {
    setEditor(EMPTY_EDITOR);
    setSlugTouched(false);
    setBanner(null);
    setViewMode('write');
  };

  const selectPost = (post: BlogPost) => {
    setEditor({
      originalSlug: post.slug,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      category: post.category,
      tags: post.tags.join(', '),
      author: post.author,
      status: post.status,
      featured: post.featured,
      seoTitle: post.seoTitle || '',
      seoDescription: post.seoDescription || '',
    });
    setSlugTouched(true);
    setBanner(null);
    setViewMode('write');
  };

  const handleTitleChange = (val: string) => {
    setEditor(prev => ({
      ...prev,
      title: val,
      slug: !slugTouched && !prev.originalSlug ? toSlug(val) : prev.slug,
    }));
  };

  const savePost = async (targetStatus?: 'draft' | 'published') => {
    setSaving(true);
    setBanner(null);

    const statusToSave = targetStatus ?? editor.status;
    const payload = {
      title: editor.title,
      slug: editor.slug || undefined,
      excerpt: editor.excerpt,
      content: editor.content,
      coverImage: editor.coverImage,
      category: editor.category,
      tags: editor.tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),
      author: editor.author,
      status: statusToSave,
      featured: editor.featured,
      seoTitle: editor.seoTitle || undefined,
      seoDescription: editor.seoDescription || undefined,
    };

    try {
      const isEditing = Boolean(editor.originalSlug);
      const url = isEditing ? `/api/blog/${editor.originalSlug}` : '/api/blog';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to save post');
      }

      const saved: BlogPost = data.post;
      setEditor(prev => ({
        ...prev,
        originalSlug: saved.slug,
        slug: saved.slug,
        status: saved.status,
      }));
      setSlugTouched(true);
      await loadPosts();
      setBanner({
        type: 'success',
        text:
          saved.status === 'published'
            ? `Published "${saved.title}" to MongoDB!`
            : `Saved draft "${saved.title}" to MongoDB.`,
      });
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save post',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('Delete this article permanently from MongoDB?')) return;
    try {
      const res = await fetch(`/api/blog/${slug}`, { method: 'DELETE' });
      if (res.ok) {
        await loadPosts();
        if (editor.originalSlug === slug) {
          setEditor(EMPTY_EDITOR);
          setSlugTouched(false);
        }
        setBanner({ type: 'success', text: 'Article deleted.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete article.' });
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07090F]">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLoginScreen
        title="Blog Content Studio"
        subtitle="Sign in with your admin password to write, optimize SEO, and publish engineering articles."
        password={password}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        error={authError}
        loading={authLoading}
      />
    );
  }

  const visiblePosts = posts.filter(post => {
    if (filterStatus !== 'all' && post.status !== filterStatus) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.slug.toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell
      title="Blog Studio"
      subtitle="Write, preview, and publish SEO-optimized articles directly to MongoDB"
      onLogout={handleLogout}
      actions={
        <>
          <Button variant="outline" size="sm" asChild>
            <Link href="/blog" target="_blank">
              View Live Blog
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </Button>
          <Button size="sm" onClick={startNewPost}>
            <Plus className="w-4 h-4" />
            New Article
          </Button>
        </>
      }
    >
      <div className="w-full space-y-5">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Total Articles</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            <p className="text-xs text-neutral-500 mt-0.5">Stored in MongoDB</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Published Live</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.published}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Indexed on /blog &amp; sitemap</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Drafts</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
              {stats.drafts}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Unpublished work in progress</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <p className="text-xs font-medium text-neutral-500">Featured Posts</p>
            <p className="text-2xl font-bold text-brand-600 dark:text-brand-400 mt-1">
              {stats.featured}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">Pinned at top of /blog</p>
          </div>
        </div>

        {banner && (
          <div
            className={cn(
              'p-4 rounded-xl border flex items-center justify-between gap-4 text-sm',
              banner.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            )}
          >
            <div className="flex items-center gap-2">
              {banner.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <div className="flex items-center gap-3">
              {editor.originalSlug && editor.status === 'published' && (
                <Link
                  href={`/blog/${editor.originalSlug}`}
                  target="_blank"
                  className="font-semibold underline shrink-0"
                >
                  Open Post →
                </Link>
              )}
              <button
                type="button"
                onClick={() => setBanner(null)}
                className="opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Unified Full-Width Toolbar */}
        <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('saved')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'saved'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <FileText className="w-3.5 h-3.5" />
              Saved Articles ({posts.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('write')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'write'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Write &amp; SEO
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                viewMode === 'preview'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
              )}
            >
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </button>
          </div>

          {viewMode !== 'saved' && (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={saving}
                onClick={() => savePost('draft')}
              >
                <Save className="w-3.5 h-3.5" />
                Save Draft
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={saving}
                onClick={() => savePost('published')}
              >
                {saving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                {editor.originalSlug ? 'Publish / Update' : 'Publish Article'}
              </Button>
            </div>
          )}
        </div>

        {/* Workspace Content (100% Full Width) */}
        {viewMode === 'saved' ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'published', 'draft'] as const).map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setFilterStatus(st)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors',
                      filterStatus === st
                        ? 'bg-brand-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70'
                    )}
                  >
                    {st === 'all' ? `All (${posts.length})` : st}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search title, category, slug..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {visiblePosts.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-sm text-neutral-500">No articles match this filter.</p>
                <Button size="sm" onClick={startNewPost}>
                  <Plus className="w-4 h-4" />
                  Write New Article
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      <th className="py-3 px-4">Article Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Read Time</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {visiblePosts.map(post => (
                      <tr
                        key={post.id}
                        className="hover:bg-neutral-50/80 dark:hover:bg-neutral-950/60 transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-neutral-900 dark:text-white">
                            {post.title}
                          </p>
                          <p className="text-xs font-mono text-neutral-500 mt-0.5">
                            /blog/{post.slug}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-neutral-600 dark:text-neutral-300 whitespace-nowrap">
                          {post.category}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                          {post.readingTime}
                        </td>
                        <td className="py-3.5 px-4 text-center whitespace-nowrap">
                          <span
                            className={cn(
                              'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase',
                              post.status === 'published'
                                ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                            )}
                          >
                            {post.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => selectPost(post)}
                            >
                              Edit
                            </Button>
                            {post.status === 'published' && (
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/blog/${post.slug}`} target="_blank">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                              </Button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDelete(post.slug)}
                              className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                              aria-label={`Delete ${post.title}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : viewMode === 'preview' ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-xs font-semibold mb-3">
              {editor.category || 'Engineering'}
            </span>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-3">
              {editor.title || 'Untitled Article'}
            </h2>
            <p className="text-base text-neutral-600 dark:text-neutral-400 mb-8">
              {editor.excerpt}
            </p>
            <MarkdownRenderer content={editor.content} />
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Article Title *
              </label>
              <input
                type="text"
                value={editor.title}
                onChange={e => handleTitleChange(e.target.value)}
                placeholder="e.g. How We Engineered a Zero-Drop WhatsApp Lead Pipeline"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={editor.slug}
                  onChange={e => {
                    setSlugTouched(true);
                    setEditor(p => ({ ...p, slug: e.target.value }));
                  }}
                  placeholder="auto-generated-from-title"
                  className="w-full px-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Category *
                </label>
                <input
                  type="text"
                  value={editor.category}
                  onChange={e => setEditor(p => ({ ...p, category: e.target.value }))}
                  placeholder="Architecture, AI & Automation, Case Studies"
                  className="w-full px-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Excerpt (Summary) *
              </label>
              <textarea
                rows={2}
                value={editor.excerpt}
                onChange={e => setEditor(p => ({ ...p, excerpt: e.target.value }))}
                placeholder="Short 1–2 sentence summary shown on the blog index and social previews..."
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Content (Markdown) *
              </label>
              <textarea
                rows={15}
                value={editor.content}
                onChange={e => setEditor(p => ({ ...p, content: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Cover Image Path/URL
                </label>
                <input
                  type="text"
                  value={editor.coverImage}
                  onChange={e => setEditor(p => ({ ...p, coverImage: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={editor.tags}
                  onChange={e => setEditor(p => ({ ...p, tags: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Author
                </label>
                <input
                  type="text"
                  value={editor.author}
                  onChange={e => setEditor(p => ({ ...p, author: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50/70 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  Search Engine Optimization (Optional Overrides)
                </span>
                <span className="text-[11px] text-neutral-500">
                  Recommended: 50–60 char title, 140–160 char description
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      SEO Meta Title
                    </label>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {(editor.seoTitle || editor.title).length}/60
                    </span>
                  </div>
                  <input
                    type="text"
                    value={editor.seoTitle}
                    onChange={e => setEditor(p => ({ ...p, seoTitle: e.target.value }))}
                    placeholder="Defaults to article title if left blank"
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      SEO Meta Description
                    </label>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {(editor.seoDescription || editor.excerpt).length}/160
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={editor.seoDescription}
                    onChange={e => setEditor(p => ({ ...p, seoDescription: e.target.value }))}
                    placeholder="Defaults to article excerpt if left blank"
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="featured-checkbox"
                type="checkbox"
                checked={editor.featured}
                onChange={e => setEditor(p => ({ ...p, featured: e.target.checked }))}
                className="rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
              />
              <label
                htmlFor="featured-checkbox"
                className="text-sm text-neutral-700 dark:text-neutral-300"
              >
                Feature this article at the top of `/blog`
              </label>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
