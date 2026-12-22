'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExploreDirectory: () => void;
}

const HERO_VIDEO_SRC =
  '/assets/aistudio/f9c6c009-bea9-4809-9b28-5415b5ae7c61__1__3d6682f9.mp4';

export default function HeroSection({ onExploreDirectory }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore autoplay restrictions if browser blocks playback
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-screen w-full items-center justify-center overflow-hidden bg-[#1A1816] supports-[height:100dvh]:h-[100dvh] supports-[min-height:100dvh]:min-h-[100dvh]"
    >
      {/* Full-Bleed Cinematic Background Video with Subtle Ken Burns */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Soft Dark Gradient Overlay for Cinematic Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1816]/45 via-[#1A1816]/35 to-[#1A1816]/55"
      />

      {/* Centered Editorial Heading & Single CTA */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-[#FAF8F5] drop-shadow-sm text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block"
          >
            Temukan Desainer Interior
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block italic"
          >
            Tepat untuk Ruang Anda
          </motion.span>
        </h1>

        <motion.button
          type="button"
          onClick={onExploreDirectory}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.34,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#FAF8F5] px-8 py-3.5 font-sans text-sm font-medium tracking-wide text-[#1A1816] shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816] md:mt-10"
        >
          Jelajahi Desainer
        </motion.button>
      </div>
    </section>
  );
}
