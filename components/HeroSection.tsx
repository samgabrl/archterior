'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExploreDirectory: () => void;
}

interface HeroGalleryItem {
  id: string;
  src: string;
  alt: string;
}

const HERO_GALLERY_ITEMS: HeroGalleryItem[] = [
  {
    id: 'gallery-1',
    src: '/images/designers/eko-1.jpg',
    alt: 'Ruang keluarga modern hangat dengan panel kayu alami dan cahaya lembut',
  },
  {
    id: 'gallery-2',
    src: '/images/designers/agatha-2.jpg',
    alt: 'Ruang tamu bergaya mid-century modern dengan material tekstural hangat',
  },
  {
    id: 'gallery-3',
    src: '/images/designers/shirley-1.jpg',
    alt: 'Interior ruang duduk modern klasik elegan dengan palet netral krem',
  },
  {
    id: 'gallery-4',
    src: '/images/designers/denny-1.jpg',
    alt: 'Paviliun hunian tropis modern dengan bukaan ruang lapang dan kayu jati',
  },
  {
    id: 'gallery-5',
    src: '/images/designers/roland-1.png',
    alt: 'Penthouse kontemporer mewah dengan furnitur bespoke berdetail halus',
  },
  {
    id: 'gallery-6',
    src: '/images/designers/vivian-1.webp',
    alt: 'Ruang tamu residensial dengan kurasi marmer alami dan pencahayaan dramatis',
  },
  {
    id: 'gallery-7',
    src: '/images/designers/santi-2.jpg',
    alt: 'Salon hunian kontemporer eklektik dengan sentuhan kriya dan warna hangat',
  },
  {
    id: 'gallery-8',
    src: '/images/designers/revano-1.jpg',
    alt: 'Atrium arsitektural skulptural dengan harmoni garis ruang modern',
  },
];

// Repeat 3 identical sets so infinite scrolling wraps seamlessly both left and right
const MARQUEE_SETS = [0, 1, 2] as const;

export default function HeroSection({ onExploreDirectory }: HeroSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  // Mutable animation state (keeps 60/120fps rAF loop completely free of React re-renders)
  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const isHorizontalDragRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const measureSetWidth = () => {
      const firstSet = firstSetRef.current;
      const track = trackRef.current;
      if (!firstSet || !track) return;

      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
      const width = firstSet.offsetWidth + gap;

      if (width > 0) {
        const prevWidth = setWidthRef.current;
        setWidthRef.current = width;
        if (prevWidth === 0) {
          // Initialize in the middle copy so both left & right drags have full buffer
          offsetRef.current = -width;
        }
      }
    };

    measureSetWidth();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && firstSetRef.current) {
      resizeObserver = new ResizeObserver(measureSetWidth);
      resizeObserver.observe(firstSetRef.current);
    }
    window.addEventListener('resize', measureSetWidth);

    let rafId = 0;
    let lastTime = performance.now();

    const normalizeOffset = (value: number, setWidth: number) => {
      if (setWidth <= 0) return value;
      let next = value;
      while (next <= -2 * setWidth) next += setWidth;
      while (next > -setWidth) next -= setWidth;
      return next;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50) / 1000;
      lastTime = now;

      const setWidth = setWidthRef.current;
      const track = trackRef.current;

      if (setWidth > 0 && track) {
        if (!isHorizontalDragRef.current) {
          // Apply gentle inertia after user releases swipe/drag
          if (Math.abs(velocityRef.current) > 0.15) {
            offsetRef.current += velocityRef.current;
            velocityRef.current *= Math.pow(0.92, dt * 60);
          } else {
            velocityRef.current = 0;
            // Smooth automatic right-to-left marquee when idle
            const canAutoScroll =
              !reducedMotionRef.current &&
              !isHoveredRef.current &&
              !isPointerDownRef.current &&
              now >= pauseUntilRef.current;

            if (canAutoScroll) {
              const autoSpeedPxPerSec = 36;
              offsetRef.current -= autoSpeedPxPerSec * dt;
            }
          }
        }

        offsetRef.current = normalizeOffset(offsetRef.current, setWidth);
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', measureSetWidth);
      resizeObserver?.disconnect();
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      isHoveredRef.current = true;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      isHoveredRef.current = false;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    isPointerDownRef.current = true;
    isHorizontalDragRef.current = e.pointerType === 'mouse';
    pointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;

    if (e.pointerType === 'mouse') {
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || pointerIdRef.current !== e.pointerId) {
      return;
    }

    const dxFromStart = e.clientX - startXRef.current;
    const dyFromStart = e.clientY - startYRef.current;

    // On touch devices, wait until horizontal swipe intent is clear so vertical page scroll stays smooth
    if (!isHorizontalDragRef.current) {
      if (Math.abs(dyFromStart) > 8 && Math.abs(dyFromStart) > Math.abs(dxFromStart)) {
        isPointerDownRef.current = false;
        pointerIdRef.current = null;
        return;
      }
      if (Math.abs(dxFromStart) > 6) {
        isHorizontalDragRef.current = true;
        setIsDragging(true);
        lastXRef.current = e.clientX;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      } else {
        return;
      }
    }

    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current += deltaX;
    velocityRef.current = deltaX * 0.85;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current && !isHorizontalDragRef.current) return;

    if (
      pointerIdRef.current !== null &&
      e.currentTarget.hasPointerCapture(pointerIdRef.current)
    ) {
      try {
        e.currentTarget.releasePointerCapture(pointerIdRef.current);
      } catch {
        // Ignore if already released
      }
    }

    isPointerDownRef.current = false;
    isHorizontalDragRef.current = false;
    pointerIdRef.current = null;
    setIsDragging(false);

    // Brief gentle pause after release before auto-marquee resumes
    pauseUntilRef.current = performance.now() + 450;
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#F7F4EF] pt-28 sm:pt-36 lg:pt-40"
    >
      {/* Subtle Architectural Interior Perspective Line-Art Sketch (Opacity ~6.5%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] select-none overflow-hidden sm:h-[640px]"
        style={{
          maskImage:
            'radial-gradient(ellipse 88% 82% at 50% 38%, black 45%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 82% at 50% 38%, black 45%, transparent 100%)',
        }}
      >
        <svg
          viewBox="0 0 1440 660"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full text-[#231F1D] opacity-[0.065]"
        >
          {/* One-point perspective architectural room shell */}
          <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            {/* Back wall structural frame */}
            <rect x="410" y="110" width="620" height="360" />
            <rect x="435" y="132" width="570" height="316" strokeDasharray="3 5" />

            {/* Perspective ceiling & floor converging lines */}
            <line x1="0" y1="0" x2="410" y2="110" />
            <line x1="1440" y1="0" x2="1030" y2="110" />
            <line x1="0" y1="620" x2="410" y2="470" />
            <line x1="1440" y1="620" x2="1030" y2="470" />

            {/* Ceiling cove architectural recesses */}
            <line x1="120" y1="0" x2="465" y2="110" />
            <line x1="1320" y1="0" x2="975" y2="110" />
            <line x1="360" y1="0" x2="540" y2="110" />
            <line x1="1080" y1="0" x2="900" y2="110" />
            <line x1="410" y1="68" x2="1030" y2="68" />
            <line x1="255" y1="32" x2="1185" y2="32" />

            {/* Left wall architectural window & louvered blinds */}
            <polygon points="48,48 310,126 310,432 48,510" />
            <polygon points="68,72 292,138 292,420 68,486" />
            <line x1="180" y1="88" x2="180" y2="468" />
            <line x1="68" y1="115" x2="292" y2="170" />
            <line x1="68" y1="145" x2="292" y2="195" />
            <line x1="68" y1="175" x2="292" y2="220" />
            <line x1="68" y1="205" x2="292" y2="245" />
            <line x1="68" y1="235" x2="292" y2="270" />
            <line x1="68" y1="265" x2="292" y2="295" />
            <line x1="68" y1="295" x2="292" y2="320" />
            <line x1="68" y1="325" x2="292" y2="345" />
            <line x1="68" y1="355" x2="292" y2="370" />
            <line x1="68" y1="385" x2="292" y2="395" />

            {/* Left architectural framing & console elevation */}
            <polygon points="325,132 396,154 396,448 325,470" />
            <line x1="0" y1="420" x2="310" y2="388" />
            <line x1="0" y1="452" x2="310" y2="412" />

            {/* Right wall tall drapery & vertical fluted architectural panels */}
            <polygon points="1130,126 1392,48 1392,510 1130,432" />
            <line x1="1158" y1="118" x2="1158" y2="440" />
            <line x1="1186" y1="110" x2="1186" y2="448" />
            <line x1="1214" y1="102" x2="1214" y2="456" />
            <line x1="1242" y1="93" x2="1242" y2="465" />
            <line x1="1270" y1="84" x2="1270" y2="473" />
            <line x1="1298" y1="76" x2="1298" y2="482" />
            <line x1="1326" y1="68" x2="1326" y2="490" />
            <line x1="1354" y1="59" x2="1354" y2="498" />

            {/* Right-side architectural sofa & side table elevation */}
            <polygon points="1044,358 1320,425 1320,518 1044,442" />
            <polygon points="1044,394 1285,456 1255,498 1018,430" />
            <ellipse cx="975" cy="485" rx="64" ry="20" />
            <ellipse cx="975" cy="512" rx="58" ry="18" />
            <line x1="911" y1="485" x2="917" y2="512" />
            <line x1="1039" y1="485" x2="1033" y2="512" />

            {/* Center archway & sculptural drafting arcs */}
            <path d="M565,470 L565,245 A155,155 0 0,1 875,245 L875,470" />
            <path d="M605,470 L605,255 A115,115 0 0,1 835,255 L835,470" strokeDasharray="4 4" />
            <line x1="720" y1="36" x2="720" y2="150" />
            <circle cx="720" cy="172" r="22" />

            {/* Subtle architectural floor grid lines */}
            <line x1="220" y1="540" x2="1220" y2="540" />
            <line x1="100" y1="585" x2="1340" y2="585" />
            <line x1="560" y1="470" x2="430" y2="620" />
            <line x1="720" y1="470" x2="720" y2="620" />
            <line x1="880" y1="470" x2="1010" y2="620" />
          </g>
        </svg>
      </div>

      {/* Centered Editorial Copy & Single CTA */}
      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center px-6 text-center sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-serif text-[36px] leading-[1.1] tracking-[-0.015em] text-[#231F1D] text-balance sm:text-[52px] md:text-[60px] lg:text-[68px]">
            <span className="block">Temukan Desainer Interior</span>
            <span className="block italic">Tepat untuk Ruang Anda</span>
          </h1>

          <p className="mt-5 max-w-xl font-sans text-[15px] font-normal leading-[1.7] text-[#5C524B] sm:mt-6 sm:text-[16.5px]">
            Archterior adalah layanan yang membantu Anda menemukan desainer
            interior yang paling sesuai dengan selera gaya desain dan anggaran
            Anda.
          </p>

          <div className="mt-8 sm:mt-10">
            <button
              type="button"
              onClick={onExploreDirectory}
              className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#231F1D] px-8 py-3.5 font-sans text-[14px] font-medium tracking-[0.02em] text-[#F7F4EF] shadow-[0_10px_28px_rgba(35,31,29,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3A322E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#231F1D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F4EF] sm:px-9 sm:py-4 sm:text-[14.5px]"
            >
              Jelajahi Designer
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Curved Panoramic Marquee Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-10 w-full sm:mt-14 lg:mt-16"
      >
        <div
          role="region"
          aria-label="Galeri Inspirasi Interior Archterior — geser ke kiri atau kanan untuk menjelajahi"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{ touchAction: 'pan-y' }}
          className={`relative w-full overflow-hidden select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Top Concave Panoramic Curve Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -top-px z-20 block h-[34px] w-full sm:h-[52px] lg:h-[74px]"
          >
            <path d="M0,0 L1440,0 L1440,2 Q720,84 0,2 Z" fill="#F7F4EF" />
          </svg>

          {/* Seamless Infinite Marquee Track (3 identical sets for bidirectional drag) */}
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-3 will-change-transform sm:gap-4"
          >
            {MARQUEE_SETS.map((setIndex) => (
              <div
                key={setIndex}
                ref={setIndex === 0 ? firstSetRef : undefined}
                aria-hidden={setIndex !== 0}
                className="flex shrink-0 items-stretch gap-3 sm:gap-4"
              >
                {HERO_GALLERY_ITEMS.map((item, idx) => (
                  <div
                    key={`${setIndex}-${item.id}`}
                    className="relative h-[270px] w-[225px] shrink-0 overflow-hidden bg-[#E7DFD3] sm:h-[340px] sm:w-[280px] lg:h-[420px] lg:w-[340px]"
                  >
                    <Image
                      src={item.src}
                      alt={setIndex === 0 ? item.alt : ''}
                      fill
                      priority={setIndex === 0 && idx < 4}
                      draggable={false}
                      sizes="(max-width: 640px) 225px, (max-width: 1024px) 280px, 340px"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom Concave Panoramic Curve Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-px z-20 block h-[34px] w-full sm:h-[52px] lg:h-[74px]"
          >
            <path d="M0,84 L1440,84 L1440,82 Q720,0 0,82 Z" fill="#F7F4EF" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
