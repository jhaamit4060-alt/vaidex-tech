'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { AnalyticsScripts } from '@/components/layout/AnalyticsScripts';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ScrollProgressBar />
      {children}
      <CommandPalette />
      <AnalyticsScripts />
    </ThemeProvider>
  );
}
