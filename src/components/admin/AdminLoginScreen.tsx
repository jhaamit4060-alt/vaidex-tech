'use client';

import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Lock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface AdminLoginScreenProps {
  title: string;
  subtitle: string;
  password: string;
  onPasswordChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error?: string;
  loading?: boolean;
}

export function AdminLoginScreen({
  title,
  subtitle,
  password,
  onPasswordChange,
  onSubmit,
  error,
  loading,
}: AdminLoginScreenProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-[#07090F] relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(79,70,229,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(124,58,237,0.16),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md p-8 rounded-2xl bg-[#0E1322]/95 border border-white/10 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <BrandLogo variant="dark" size="md" />
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[11px] font-semibold text-indigo-300">
            <Lock className="w-3 h-3" />
            Secure Admin
          </span>
        </div>

        <h1 className="text-2xl font-bold text-white mb-1.5">{title}</h1>
        <p className="text-sm text-slate-400 mb-6 leading-relaxed">{subtitle}</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoFocus
              value={password}
              onChange={e => onPasswordChange(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              className="w-full px-4 py-2.5 rounded-xl bg-[#07090F] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In to Admin OS'}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 text-center">
          <Link href="/" className="text-xs text-slate-400 hover:text-indigo-300 transition-colors">
            ← Return to VaidexTech Website
          </Link>
        </div>
      </div>
    </div>
  );
}
