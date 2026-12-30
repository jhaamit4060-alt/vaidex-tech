'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/types';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { Button } from '@/components/ui/Button';
import {
  Lock,
  Plus,
  Save,
  Trash2,
  Eye,
  Edit3,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  Sparkles,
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
  content: '## Introduction\n\nWrite your article in **Markdown** here...\n\n### Key Takeaways\n- Point one\n- Point two\n',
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
  const [editor, setEditor] = useState<EditorState>(EMPTY_EDITOR);
  const [slugTouched, setSlugTouched] = useState(false);
  const [viewMode, setViewMode] = useState<'write' | 'preview'>('write');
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
            ? `Published "${saved.title}" successfully!`
            : `Saved draft "${saved.title}".`,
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
    if (!confirm('Delete this article permanently?')) return;
    try {
      const res = await fetch(`/api/blog/${slug}`, { method: 'DELETE' });
      if (res.ok) {
        await loadPosts();
        if (editor.originalSlug === slug) {
          startNewPost();
        }
        setBanner({ type: 'success', text: 'Article deleted.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete article.' });
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-neutral-950">
        <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 bg-neutral-50 dark:bg-neutral-950">
        <div className="w-full max-w-md p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Blog Admin Studio
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
            Enter your admin password to write, edit, and publish engineering articles.
          </p>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={authLoading}>
              {authLoading ? 'Signing in...' : 'Sign In to Studio'}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const visiblePosts = posts.filter(p => (filterStatus === 'all' ? true : p.status === filterStatus));

  return (
    <div className="min-h-screen pt-24 pb-16 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Sparkles className="w-3.5 h-3.5" />
              Content Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
              Blog Admin Panel
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" onClick={startNewPost} className="gap-1.5">
              <Plus className="w-4 h-4" />
              New Article
            </Button>
            <Button variant="ghost" size="sm" asChild className="gap-1.5">
              <Link href="/admin/careers">
                Careers Admin
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="gap-1.5">
              <Link href="/blog" target="_blank">
                View Live Blog
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-neutral-500">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {banner && (
          <div
            className={cn(
              'mb-6 p-4 rounded-xl border flex items-center justify-between gap-4 text-sm',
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
            {editor.originalSlug && editor.status === 'published' && (
              <Link
                href={`/blog/${editor.originalSlug}`}
                target="_blank"
                className="font-semibold underline shrink-0"
              >
                Open Post →
              </Link>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar: Posts List */}
          <aside className="lg:col-span-4 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-500" />
                Articles ({posts.length})
              </h2>
              <div className="flex gap-1">
                {(['all', 'published', 'draft'] as const).map(st => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={cn(
                      'px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors',
                      filterStatus === st
                        ? 'bg-brand-600 text-white'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    )}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
              {visiblePosts.map(post => {
                const isActive = editor.originalSlug === post.slug;
                return (
                  <div
                    key={post.id}
                    className={cn(
                      'p-3 rounded-xl border transition-colors cursor-pointer group',
                      isActive
                        ? 'bg-brand-50/70 dark:bg-brand-950/30 border-brand-500/50'
                        : 'bg-neutral-50/60 dark:bg-neutral-950/50 border-neutral-200 dark:border-neutral-800 hover:border-brand-500/40'
                    )}
                    onClick={() => selectPost(post)}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={cn(
                          'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase',
                          post.status === 'published'
                            ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                        )}
                      >
                        {post.status}
                      </span>
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          handleDelete(post.slug);
                        }}
                        className="p-1 rounded text-neutral-400 hover:text-red-500 opacity-70 group-hover:opacity-100"
                        aria-label={`Delete ${post.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-2">
                      {post.title}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      {post.category} • {post.readingTime}
                    </p>
                  </div>
                );
              })}

              {visiblePosts.length === 0 && (
                <p className="text-sm text-neutral-500 text-center py-8">
                  No articles in this filter.
                </p>
              )}
            </div>
          </aside>

          {/* Main Editor */}
          <main className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('write')}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                    viewMode === 'write'
                      ? 'bg-brand-600 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  )}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('preview')}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                    viewMode === 'preview'
                      ? 'bg-brand-600 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  )}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Live Preview
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={saving}
                  onClick={() => savePost('draft')}
                  className="gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Draft
                </Button>
                <Button
                  type="button"
                  size="sm"
                  disabled={saving}
                  onClick={() => savePost('published')}
                  className="gap-1.5"
                >
                  {saving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  {editor.originalSlug ? 'Publish / Update' : 'Publish Article'}
                </Button>
              </div>
            </div>

            {viewMode === 'preview' ? (
              <div className="py-4">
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
              <div className="space-y-4">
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
                    rows={14}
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

                <div className="flex items-center gap-2 pt-2">
                  <input
                    id="featured-checkbox"
                    type="checkbox"
                    checked={editor.featured}
                    onChange={e => setEditor(p => ({ ...p, featured: e.target.checked }))}
                    className="rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
                  />
                  <label htmlFor="featured-checkbox" className="text-sm text-neutral-700 dark:text-neutral-300">
                    Feature this article at the top of `/blog`
                  </label>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
