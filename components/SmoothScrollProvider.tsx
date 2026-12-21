'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProviderProps {
  isLocked?: boolean;
}

export const SCROLL_RESET_EVENT = 'archterior-scroll-reset';

export default function SmoothScrollProvider({
  isLocked = false,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const isLockedRef = useRef(isLocked);

  useEffect(() => {
    isLockedRef.current = isLocked;
    if (isLocked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isLocked]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;

    if (isLockedRef.current) {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleScrollReset = () => {
      lenis.scrollTo(0, { immediate: true });
    };
    window.addEventListener(SCROLL_RESET_EVENT, handleScrollReset);

    return () => {
      window.removeEventListener(SCROLL_RESET_EVENT, handleScrollReset);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}
