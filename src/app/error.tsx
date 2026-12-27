'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled route error:', error);
  }, [error]);

  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-white dark:bg-neutral-950 px-4 py-24">
      <div className="max-w-lg w-full text-center space-y-6">
        <span className="section-eyebrow inline-block text-rose-600 dark:text-rose-400">
          Unexpected Error
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Something went wrong while loading this page.
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          You can try reloading this section. If the problem keeps happening, head back home or let us know via the contact page.
        </p>
        {error.digest && (
          <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
            Reference: {error.digest}
          </p>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button size="lg" onClick={() => reset()} className="gap-2 min-w-[160px]">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </Button>
          <Button variant="outline" size="lg" asChild className="gap-2 min-w-[160px]">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
