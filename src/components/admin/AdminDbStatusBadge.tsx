'use client';

import { useEffect, useState } from 'react';
import { Database } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DbStatus {
  mode: 'mongodb' | 'local-json';
  connected: boolean;
  database: string | null;
  error?: string;
}

interface AdminDbStatusBadgeProps {
  variant?: 'light' | 'dark';
}

export function AdminDbStatusBadge({ variant = 'light' }: AdminDbStatusBadgeProps) {
  const [status, setStatus] = useState<DbStatus | null>(null);

  useEffect(() => {
    fetch('/api/admin/db-status')
      .then(r => r.json())
      .then(data => {
        if (data && data.mode) {
          setStatus(data);
        }
      })
      .catch(() => undefined);
  }, []);

  if (!status) return null;

  const isMongoLive = status.mode === 'mongodb' && status.connected;
  const isMongoError = status.mode === 'mongodb' && !status.connected;

  if (variant === 'dark') {
    return (
      <div
        title={
          status.error ||
          (isMongoLive
            ? `Connected to MongoDB (${status.database})`
            : 'Add MONGODB_URI to .env.local to enable MongoDB')
        }
        className={cn(
          'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[11px] font-semibold border',
          isMongoLive
            ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
            : isMongoError
              ? 'bg-red-500/10 border-red-400/25 text-red-300'
              : 'bg-amber-500/10 border-amber-400/25 text-amber-300'
        )}
      >
        <span className="inline-flex items-center gap-2 min-w-0 truncate">
          <span
            className={cn(
              'w-2 h-2 rounded-full shrink-0',
              isMongoLive ? 'bg-emerald-400 animate-pulse' : isMongoError ? 'bg-red-400' : 'bg-amber-400'
            )}
          />
          <span className="truncate">
            {isMongoLive
              ? `MongoDB · ${status.database}`
              : isMongoError
                ? 'MongoDB Error'
                : 'Local JSON Mode'}
          </span>
        </span>
        <Database className="w-3.5 h-3.5 shrink-0 opacity-75" />
      </div>
    );
  }

  return (
    <span
      title={
        status.error ||
        (isMongoLive
          ? `Connected to MongoDB (${status.database})`
          : 'Add MONGODB_URI to .env.local to enable MongoDB')
      }
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border',
        isMongoLive
          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
          : isMongoError
            ? 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
      )}
    >
      <Database className="w-3 h-3" />
      {isMongoLive
        ? `MongoDB (${status.database})`
        : isMongoError
          ? 'MongoDB Error'
          : 'Local JSON (Ready for MongoDB)'}
    </span>
  );
}
