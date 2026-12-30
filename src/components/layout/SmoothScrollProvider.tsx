'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProviderProps {
  isLocked?: boolean;
}

export const SCROLL_RESET_EVENT = 'archterior-scroll-reset';
export const SCROLL_TO_EVENT = 'archterior-scroll-to';
export const SCROLL_LOCK_EVENT = 'archterior-scroll-lock';
export const SCROLL_UNLOCK_EVENT = 'archterior-scroll-unlock';

export interface ScrollToEventDetail {
  top: number;
  immediate?: boolean;
}

export default function SmoothScrollProvider({
  isLocked = false,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const isLockedRef = useRef(isLocked);
  const externalLockCountRef = useRef(0);

  const syncLockState = () => {
    const shouldLock = isLockedRef.current || externalLockCountRef.current > 0;
    if (shouldLock) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  };

  useEffect(() => {
    isLockedRef.current = isLocked;
    syncLockState();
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
    syncLockState();

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleScrollReset = () => {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true });
    };
    const handleScrollTo = (event: Event) => {
      const detail = (event as CustomEvent<ScrollToEventDetail>).detail;
      const targetTop = typeof detail?.top === 'number' ? detail.top : 0;
      const immediate = detail?.immediate ?? true;
      lenis.resize();
      lenis.scrollTo(targetTop, { immediate });
    };
    const handleScrollLock = () => {
      externalLockCountRef.current += 1;
      syncLockState();
    };
    const handleScrollUnlock = () => {
      externalLockCountRef.current = Math.max(
        0,
        externalLockCountRef.current - 1
      );
      syncLockState();
    };

    window.addEventListener(SCROLL_RESET_EVENT, handleScrollReset);
    window.addEventListener(SCROLL_TO_EVENT, handleScrollTo);
    window.addEventListener(SCROLL_LOCK_EVENT, handleScrollLock);
    window.addEventListener(SCROLL_UNLOCK_EVENT, handleScrollUnlock);

    return () => {
      window.removeEventListener(SCROLL_RESET_EVENT, handleScrollReset);
      window.removeEventListener(SCROLL_TO_EVENT, handleScrollTo);
      window.removeEventListener(SCROLL_LOCK_EVENT, handleScrollLock);
      window.removeEventListener(SCROLL_UNLOCK_EVENT, handleScrollUnlock);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}
