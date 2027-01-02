'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './ThemeProvider';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { AnalyticsScripts } from '@/components/layout/AnalyticsScripts';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { WhatsAppSupportWidget } from '@/components/contact/WhatsAppSupportWidget';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ScrollProgressBar />
        {children}
        <CommandPalette />
        <WhatsAppSupportWidget />
        <AnalyticsScripts />
      </ThemeProvider>
    </MotionConfig>
  );
}
