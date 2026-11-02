'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Home, ArrowRight, RefreshCw, ExternalLink } from 'lucide-react';

export default function NotFound() {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = '/contact';
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center max-w-md mx-auto p-8"
      >
        <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
          <span className="text-white text-3xl font-bold">404</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
          Page Not Found
        </h1>

        <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved to another URL.
        </p>

        <div className="space-y-4 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm font-medium">
            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
            Redirecting to Contact page in <span className="font-mono font-bold">{countdown}s</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="gap-2 min-w-[200px]">
            <Link href="/contact">
              Go to Contact Page
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="gap-2 min-w-[200px]">
            <Link href="/">
              <Home className="h-5 w-5" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
        </div>

        <p className="mt-8 text-sm text-neutral-500 dark:text-neutral-400">
          If you&apos;re not redirected automatically, click the button above.
        </p>
      </motion.div>
    </main>
  );
}