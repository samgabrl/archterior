'use client';

import { useEffect, useRef, useState } from 'react';
import ArchteriorLogo from '@/components/layout/ArchteriorLogo';

const HERO_VIDEO_SRC =
  '/assets/videos/f9c6c009-bea9-4809-9b28-5415b5ae7c61__1__3d6682f9.mp4';
const INTRO_STORAGE_KEY = 'archterior_intro_seen';

type IntroPhase = 'init' | 'logo' | 'reveal' | 'expand' | 'fade' | 'done';

export default function IntroPreloader() {
  const [phase, setPhase] = useState<IntroPhase>('init');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const previousOverflow = document.body.style.overflow;
    let alreadySeen = false;

    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    const markSeenAndUnlock = () => {
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors in private browsing
      }
      document.body.style.overflow = previousOverflow;
    };

    if (alreadySeen) {
      schedule(() => setPhase('done'), 0);
      return () => {
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore autoplay restrictions
        });
      }
    }

    // Fase 1 (0.0s - 0.55s): Logo & sub-teks masuk
    schedule(() => setPhase('logo'), 20);
    // Fase 2 (0.55s - 1.25s): Celah terbuka & 1 kotak kecil video muncul di tengah
    schedule(() => setPhase('reveal'), 550);
    // Fase 3 (1.25s - 2.10s): Logo memudar & kotak video zoom-in penuh ke Hero
    schedule(() => setPhase('expand'), 1250);
    // Transisi akhir (2.10s - 2.35s): Fade out singkat mengungkap HeroSection
    schedule(() => setPhase('fade'), 2100);
    schedule(() => {
      markSeenAndUnlock();
      setPhase('done');
    }, 2350);

    // Fallback keras 2800ms agar overlay pasti tertutup & scroll kembali normal
    schedule(() => {
      markSeenAndUnlock();
      setPhase('done');
    }, 2800);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === 'done') {
    return null;
  }

  const showLogo = phase === 'logo' || phase === 'reveal';
  const isSplit = phase === 'reveal' || phase === 'expand' || phase === 'fade';
  const isVideoVisible =
    phase === 'reveal' || phase === 'expand' || phase === 'fade';
  const isVideoExpanded = phase === 'expand' || phase === 'fade';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#1A1816] transition-opacity duration-[250ms] ease-out ${
        phase === 'fade' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Video Layer: Kotak kecil di tengah lalu zoom-in penuh ke 100vw x 100vh */}
      <div
        className={`pointer-events-none fixed inset-0 h-screen w-screen overflow-hidden ${
          isVideoExpanded ? 'intro-video-clip-full' : 'intro-video-clip-window'
        }`}
        style={{
          opacity: isVideoVisible ? 1 : 0,
          transition:
            'clip-path 850ms cubic-bezier(0.76, 0, 0.24, 1), opacity 420ms ease-out',
          willChange: 'clip-path, opacity',
        }}
      >
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center"
        />

        {/* Overlay gradien gelap tipis identik dengan HeroSection.tsx */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1816]/45 via-[#1A1816]/35 to-[#1A1816]/55" />
      </div>

      {/* Logo & Sub-teks yang terbelah membuka celah tengah */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        <div
          style={{
            opacity: showLogo ? 1 : 0,
            transform: isSplit ? 'translate3d(0, -12px, 0)' : 'translate3d(0, 0, 0)',
            transition:
              phase === 'expand' || phase === 'fade'
                ? 'opacity 300ms ease-out, transform 600ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'opacity 480ms ease-out, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'opacity, transform',
          }}
        >
          <ArchteriorLogo variant="light" size="lg" />
        </div>

        {/* Spacer tengah menyesuaikan ukuran kotak video 220px / 270px (16:9) */}
        <div
          className={
            isSplit ? 'h-[124px] sm:h-[152px]' : 'h-0'
          }
          style={{
            transition: 'height 620ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        <p
          className="mt-3 font-sans text-[10px] uppercase tracking-[0.38em] text-[#C8C2B8] sm:text-[11px]"
          style={{
            opacity: showLogo ? 1 : 0,
            transform: isSplit ? 'translate3d(0, 12px, 0)' : 'translate3d(0, 0, 0)',
            transition:
              phase === 'expand' || phase === 'fade'
                ? 'opacity 300ms ease-out, transform 600ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'opacity 480ms ease-out 90ms, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'opacity, transform',
          }}
        >
          INTERIOR DESIGN
        </p>
      </div>
    </div>
  );
}
