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
 * Circular portrait avatar for selected designers.
 * Falls back gracefully to a single clean monogram inside the circle
 * whenever the local portrait asset has not been uploaded yet.
 */
export function DesignerAvatar({
  src,
  name,
  sizeClass = 'w-16 h-16',
  textSizeClass = 'text-lg',
  borderClass = 'ring-1 ring-[#1A1816]/15',
  fallbackBgClass = 'bg-[#2A2724] text-[#FAF8F5]',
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
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;
  const isLoaded = loadedSrc === src;
  const initials = getDesignerInitials(name);

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[#2A2724]">
      {!hasError ? (
        <Image
          src={src}
          alt={`Potret ${name}`}
          fill
          sizes="(max-width: 640px) 160px, 220px"
          referrerPolicy="no-referrer"
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`h-full w-full object-cover object-top transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div
          aria-label={name}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2E2B28] to-[#1A1816]"
        >
          <span className="select-none font-serif text-2xl tracking-wider text-[#FAF8F5] sm:text-3xl">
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
 * Portfolio cover / gallery image with a refined charcoal gradient fallback.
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
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;
  const isLoaded = loadedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2E2B28] to-[#1A1816]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(255, 255, 255, 0.08) 0%, transparent 58%)',
          }}
        />
      </div>
    );
  }

  const mergedClassName = className.includes('transition-transform')
    ? className.replace('transition-transform', 'transition-[transform,opacity]')
    : `${className} transition-opacity duration-500 ease-out`;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailedSrc(src)}
      className={`${mergedClassName} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      draggable={draggable}
    />
  );
}
