'use client';

import Image from 'next/image';

const NEW_LOGO_IMAGE = '/assets/aistudio/122209_f24b6fe9.png';

interface ArchteriorLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'fluid';
  className?: string;
}

/**
 * Renders the new Archterior wordmark PNG (/assets/aistudio/122209_f24b6fe9.png)
 * cropped cleanly to its opaque letter bounds (1678x246 inside 2172x724)
 * with transparent background preserved:
 * - dark: solid dark charcoal (#000 / #1B1815) via brightness-0
 * - light: solid pure white (#FFFFFF) via brightness-0 invert
 */
export default function ArchteriorLogo({
  variant = 'dark',
  size = 'md',
  className = '',
}: ArchteriorLogoProps) {
  const sizeClass = {
    sm: 'w-[120px] sm:w-[132px]',
    md: 'w-[126px] sm:w-[150px] xl:w-[164px]',
    lg: 'w-[172px] sm:w-[196px]',
    fluid: 'w-full',
  }[size];

  const filterClass =
    variant === 'light'
      ? '[filter:brightness(0)_invert(1)]'
      : '[filter:brightness(0)]';

  return (
    <span
      className={`relative block aspect-[1678/246] shrink-0 select-none overflow-hidden ${sizeClass} ${className}`}
    >
      <Image
        src={NEW_LOGO_IMAGE}
        alt="Archterior"
        width={2172}
        height={724}
        priority
        referrerPolicy="no-referrer"
        style={{
          left: '-14.7795%',
          top: '-93.0894%',
          width: '129.4398%',
          height: '294.3089%',
        }}
        className={`pointer-events-none absolute max-w-none ${filterClass}`}
      />
    </span>
  );
}
