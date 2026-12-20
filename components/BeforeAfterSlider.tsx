'use client';

import {
  useCallback,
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

export default function BeforeAfterSlider({
  leftImageSrc,
  leftImageAlt,
  rightImageSrc,
  rightImageAlt,
  ariaLabel = 'Geser untuk membandingkan realisasi interior dan sketsa konsep arsitektur',
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<number>(() =>
    clamp(initialPosition, 0, 100)
  );
  const [isDragging, setIsDragging] = useState(false);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(nextPercent, 0, 100));
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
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
      setPosition((prev) => clamp(prev - step, 0, 100));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => clamp(prev + step, 0, 100));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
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
        className={`pointer-events-none absolute top-1/2 z-30 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E1DA] bg-[#FFFFFF] text-[#1A1816] shadow-[0_4px_16px_rgba(26,24,22,0.18)] transition-transform duration-150 ${
          isDragging ? 'scale-105' : ''
        }`}
        style={{ left: `${position}%` }}
      >
        <ChevronsLeftRight className="h-4 w-4 stroke-[1.75]" />
      </div>
    </div>
  );
}
