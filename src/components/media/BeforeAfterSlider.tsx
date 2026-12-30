'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import Image from 'next/image';
import { ChevronsLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  leftImageSrc: string;
  leftImageAlt: string;
  rightImageSrc: string;
  rightImageAlt: string;
  ariaLabel?: string;
  initialPosition?: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function BeforeAfterSlider({
  leftImageSrc,
  leftImageAlt,
  rightImageSrc,
  rightImageAlt,
  ariaLabel = 'Geser untuk membandingkan realisasi interior dan sketsa konsep arsitektur',
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const startPercent = clamp(initialPosition, 0, 100);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const demoRafRef = useRef<number | null>(null);
  const hasRunDemoRef = useRef(false);
  const [position, setPosition] = useState<number>(startPercent);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoSwiping, setIsAutoSwiping] = useState(false);

  const stopAutoSwipe = useCallback(() => {
    hasRunDemoRef.current = true;
    if (demoRafRef.current !== null) {
      window.cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
    setIsAutoSwiping(false);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const SEG_1_DURATION = 750;
    const SEG_2_DURATION = 1050;
    const SEG_3_DURATION = 750;
    const TOTAL_DURATION = SEG_1_DURATION + SEG_2_DURATION + SEG_3_DURATION;

    const runDemo = () => {
      if (hasRunDemoRef.current) return;
      hasRunDemoRef.current = true;
      setIsAutoSwiping(true);

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;

        if (elapsed >= TOTAL_DURATION) {
          setPosition(startPercent);
          setIsAutoSwiping(false);
          demoRafRef.current = null;
          return;
        }

        let nextPercent = startPercent;
        if (elapsed < SEG_1_DURATION) {
          const progress = easeInOutCubic(elapsed / SEG_1_DURATION);
          nextPercent = startPercent + (20 - startPercent) * progress;
        } else if (elapsed < SEG_1_DURATION + SEG_2_DURATION) {
          const progress = easeInOutCubic(
            (elapsed - SEG_1_DURATION) / SEG_2_DURATION
          );
          nextPercent = 20 + (82 - 20) * progress;
        } else {
          const progress = easeInOutCubic(
            (elapsed - SEG_1_DURATION - SEG_2_DURATION) / SEG_3_DURATION
          );
          nextPercent = 82 + (startPercent - 82) * progress;
        }

        setPosition(clamp(nextPercent, 0, 100));
        demoRafRef.current = window.requestAnimationFrame(step);
      };

      demoRafRef.current = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runDemo();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (demoRafRef.current !== null) {
        window.cancelAnimationFrame(demoRafRef.current);
        demoRafRef.current = null;
      }
    };
  }, [startPercent]);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(nextPercent, 0, 100));
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    stopAutoSwipe();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerUpOrCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stopAutoSwipe();
      setPosition((prev) => clamp(prev - step, 0, 100));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stopAutoSwipe();
      setPosition((prev) => clamp(prev + step, 0, 100));
    } else if (event.key === 'Home') {
      event.preventDefault();
      stopAutoSwipe();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      stopAutoSwipe();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onKeyDown={handleKeyDown}
      className="relative aspect-[3/4] w-full cursor-ew-resize select-none overflow-hidden rounded-[24px] bg-[#E6E2DC] touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]"
    >
      {/* Right Layer: Architectural Line Sketch (Base) */}
      <Image
        src={rightImageSrc}
        alt={rightImageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 42vw"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
      />

      {/* Left Layer: Realistic Interior Photo (Clipped horizontally, zero distortion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={leftImageSrc}
          alt={leftImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 42vw"
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        />
      </div>

      {/* Minimalist Vertical Divider Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] -translate-x-1/2 bg-[#FFFFFF]/90 shadow-[0_0_12px_rgba(26,24,22,0.25)]"
        style={{ left: `${position}%` }}
      />

      {/* Centered Circular Drag Handle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 z-30 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E1DA] bg-[#FFFFFF] text-[#1A1816] shadow-[0_4px_16px_rgba(26,24,22,0.18)] transition-all duration-200 ${
          isDragging
            ? 'scale-105'
            : isAutoSwiping
              ? 'scale-105 ring-4 ring-[#FFFFFF]/45'
              : ''
        }`}
        style={{ left: `${position}%` }}
      >
        <ChevronsLeftRight className="h-4 w-4 stroke-[1.75]" />
      </div>
    </div>
  );
}
