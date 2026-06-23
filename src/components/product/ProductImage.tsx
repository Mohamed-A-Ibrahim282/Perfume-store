'use client';
import { useState } from 'react';
import { BottleVisual } from './BottleVisual';
import { cn } from '@/lib/utils';

/**
 * Renders a real product photo (from the Fragella catalogue) and gracefully
 * falls back to the styled BottleVisual if the image is missing or fails.
 */
export function ProductImage({
  src,
  accent,
  label,
  className,
  contain = true,
}: {
  src?: string;
  accent: string;
  label?: string;
  className?: string;
  contain?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <BottleVisual accent={accent} label={label} className={className} />;
  }

  return (
    <div className={cn('relative overflow-hidden bg-white', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label ?? ''}
        loading="lazy"
        onError={() => setFailed(true)}
        className={cn(
          'h-full w-full transition-transform duration-500 group-hover:scale-[1.04]',
          contain ? 'object-contain p-4' : 'object-cover',
        )}
      />
    </div>
  );
}
