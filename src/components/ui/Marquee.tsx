'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  items: Array<{
    name: string;
    logo: string;
    website?: string;
  }>;
  className?: string;
  speed?: number;
  paused?: boolean;
  direction?: 'left' | 'right';
}

export function Marquee({ 
  items, 
  className, 
  speed = 50, 
  paused = false, 
  direction = 'left' 
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [animationPlayState, setAnimationPlayState] = useState<'running' | 'paused'>('running');
  const duplicatedItems = [...items, ...items];

  useEffect(() => {
    if (!trackRef.current) return;
    
    const track = trackRef.current;
    const itemWidth = track.scrollWidth / 2; // Half because we duplicated items
    
    // Set CSS custom properties for animation
    track.style.setProperty('--marquee-distance', `${itemWidth}px`);
    track.style.setProperty('--marquee-duration', `${speed}s`);
    track.style.setProperty('--marquee-direction', direction === 'left' ? '-1' : '1');
  }, [speed, direction, items.length]);

  const handleMouseEnter = () => setAnimationPlayState('paused');
  const handleMouseLeave = () => setAnimationPlayState('running');

  return (
    <div 
      className={cn(
        'relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className
      )} 
      aria-label="Client logos"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <style jsx>{`
        .marquee-track {
          display: flex;
          will-change: transform;
          animation: marquee var(--marquee-duration, 50s) linear infinite;
          animation-play-state: var(--marquee-play-state, running);
          transform: translateX(calc(var(--marquee-direction, -1) * 0px));
        }
        @keyframes marquee {
          0% { transform: translateX(calc(var(--marquee-direction, -1) * 0px)); }
          100% { transform: translateX(calc(var(--marquee-direction, -1) * var(--marquee-distance, 0px))); }
        }
      `}</style>
      <div 
        ref={trackRef}
        className="marquee-track" 
        role="list"
        style={{ 
          animationPlayState 
        } as React.CSSProperties}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex-shrink-0 px-3 sm:px-4 py-4" role="listitem">
            {item.website ? (
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-44 h-20 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-brand-500/40 p-4 flex items-center justify-center transition-all duration-300 shadow-xs hover:shadow-md group"
                aria-label={item.name}
              >
                <Image
                  src={item.logo}
                  alt=""
                  width={150}
                  height={56}
                  className="max-h-11 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="eager"
                  priority
                />
              </a>
            ) : (
              <div className="w-44 h-20 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 p-4 flex items-center justify-center">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={150}
                  height={56}
                  className="max-h-11 w-auto max-w-[140px] object-contain"
                  loading="eager"
                  priority
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function VerticalMarquee({ items, className, speed = 30, paused = false }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [animationPlayState, setAnimationPlayState] = useState<'running' | 'paused'>('running');
  const duplicatedItems = [...items, ...items];

  useEffect(() => {
    if (!trackRef.current) return;
    
    const track = trackRef.current;
    const itemHeight = track.scrollHeight / 2;
    
    track.style.setProperty('--marquee-distance', `${itemHeight}px`);
    track.style.setProperty('--marquee-duration', `${speed}s`);
  }, [speed, items.length]);

  const handleMouseEnter = () => setAnimationPlayState('paused');
  const handleMouseLeave = () => setAnimationPlayState('running');

  return (
    <div 
      className={cn(
        'relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className
      )} 
      aria-label="Client logos"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <style jsx>{`
        .marquee-track-vertical {
          display: flex;
          flex-direction: column;
          will-change: transform;
          animation: marqueeVertical var(--marquee-duration, 30s) linear infinite;
          animation-play-state: var(--marquee-play-state, running);
        }
        @keyframes marqueeVertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(calc(-1 * var(--marquee-distance, 0px))); }
        }
      `}</style>
      <div 
        ref={trackRef}
        className="marquee-track-vertical" 
        role="list"
        style={{ 
          animationPlayState 
        } as React.CSSProperties}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex-shrink-0 px-8 py-6" role="listitem">
            {item.website ? (
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-opacity duration-300"
                aria-label={item.name}
              >
                <Image
                  src={item.logo}
                  alt=""
                  width={200}
                  height={80}
                  className="h-20 w-auto max-w-[280px] object-contain filter drop-shadow-md"
                  loading="eager"
                  priority
                />
              </a>
            ) : (
              <div className="flex items-center justify-center">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={200}
                  height={80}
                  className="h-20 w-auto max-w-[280px] object-contain filter drop-shadow-md"
                  loading="eager"
                  priority
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}