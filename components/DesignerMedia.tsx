'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getDesignerInitials } from '@/src/data/designers';

interface DesignerAvatarProps {
  src: string;
  name: string;
  sizeClass?: string;
  textSizeClass?: string;
  borderClass?: string;
  fallbackBgClass?: string;
  className?: string;
}

/**
 * Circular portrait avatar for curated principals.
 * Falls back gracefully to a single clean monogram inside the circle
 * whenever the local portrait asset has not been uploaded yet.
 */
export function DesignerAvatar({
  src,
  name,
  sizeClass = 'w-16 h-16',
  textSizeClass = 'text-lg',
  borderClass = 'ring-1 ring-[#2C221E]/15',
  fallbackBgClass = 'bg-[#3A2D27] text-[#F5F0EC]',
  className = '',
}: DesignerAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;
  const initials = getDesignerInitials(name);

  return (
    <span
      className={`relative inline-flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full ${fallbackBgClass} ${borderClass} ${className}`}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={`Potret ${name}`}
          fill
          sizes="80px"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <span
          aria-label={name}
          className={`select-none font-sans font-medium tracking-wide ${textSizeClass}`}
        >
          {initials}
        </span>
      )}
    </span>
  );
}

interface DesignerPolaroidPortraitProps {
  src: string;
  name: string;
}

/**
 * Square portrait rendered inside the Polaroid card frame.
 * Displays clean centered monogram initials inside the Polaroid square on fallback.
 */
export function DesignerPolaroidPortrait({
  src,
  name,
}: DesignerPolaroidPortraitProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;
  const initials = getDesignerInitials(name);

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[#3A2D27]">
      {!hasError ? (
        <Image
          src={src}
          alt={`Potret ${name}`}
          fill
          sizes="(max-width: 640px) 160px, 220px"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div
          aria-label={name}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#4A3B33] to-[#2B211C]"
        >
          <span className="select-none font-serif text-2xl tracking-wider text-[#F5F0EC] sm:text-3xl">
            {initials}
          </span>
        </div>
      )}
    </div>
  );
}

interface DesignerPortfolioImageProps {
  src: string;
  alt: string;
  designerName?: string;
  studioName?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  draggable?: boolean;
}

/**
 * Portfolio cover / gallery image with a refined warm architectural gradient
 * fallback (no duplicate centered initials or repeated studio names).
 */
export function DesignerPortfolioImage({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  draggable,
}: DesignerPortfolioImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#4A3B33] to-[#261D19]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(208, 174, 146, 0.14) 0%, transparent 58%)',
          }}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
      draggable={draggable}
    />
  );
}
