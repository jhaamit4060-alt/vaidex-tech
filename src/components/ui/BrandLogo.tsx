'use client';

import { cn } from '@/lib/utils';

interface BrandLogoProps {
  /** Use 'dark' when rendering on dark backgrounds (e.g. hero, footer) */
  variant?: 'auto' | 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  hideWordmarkOnMobile?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'auto',
  size = 'md',
  showWordmark = true,
  hideWordmarkOnMobile = false,
  className,
}: BrandLogoProps) {
  const iconSizes = {
    sm: 'h-7 w-7 rounded-lg',
    md: 'h-8 w-8 rounded-lg',
    lg: 'h-9 w-9 rounded-xl',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-xl',
  };

  const primaryTextColor =
    variant === 'dark'
      ? 'text-white'
      : variant === 'light'
        ? 'text-neutral-900'
        : 'text-neutral-900 dark:text-white';

  const accentTextColor =
    variant === 'dark'
      ? 'text-indigo-400'
      : variant === 'light'
        ? 'text-brand-600'
        : 'text-brand-600 dark:text-indigo-400';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'relative flex shrink-0 items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] ring-1 ring-white/15 shadow-sm shadow-indigo-950/30',
          iconSizes[size]
        )}
      >
        <svg
          className="h-[68%] w-[68%]"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polygon
            points="8,14 19,14 29,40.5 39,14 46,14 31.5,51 24,51"
            fill="#FFFFFF"
          />
          <polygon
            points="48.5,14 56,14 41.5,51 34,51"
            fill="#818CF8"
          />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={cn(
            'font-extrabold tracking-tight leading-none',
            textSizes[size],
            primaryTextColor,
            hideWordmarkOnMobile && 'hidden sm:inline'
          )}
        >
          Vaidex<span className={cn('font-bold', accentTextColor)}>Tech</span>
        </span>
      )}
    </span>
  );
}
