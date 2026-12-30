'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

export interface ShowcaseVideoSectionProps {
  id: string;
  heading: string;
  description: string;
  videoSrc: string;
  videoAriaLabel: string;
  sectionClassName?: string;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function ShowcaseVideoSection({
  id,
  heading,
  description,
  videoSrc,
  videoAriaLabel,
  sectionClassName = 'border-b border-[#E5E1DA] bg-[#FAF8F5] px-4 py-14 sm:px-6 md:py-20',
}: ShowcaseVideoSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (!userPausedRef.current) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                setIsPlaying(false);
              });
            }
          }
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.4, 0.6] }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    // Ensure playback continues smoothly if the user unmutes while paused
    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  const headingId = `${id}-heading`;

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={headingId}
      className={sectionClassName}
    >
      <div className="mx-auto max-w-5xl">
        {/* Clean Centered Header (No Eyebrow or Badge) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <h2
            id={headingId}
            className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl font-sans text-[14.5px] font-normal leading-relaxed text-[#635F5A] sm:text-[15.5px]">
            {description}
          </p>
        </motion.div>

        {/* 16:9 Landscape Video Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="relative mx-auto mt-8 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-950 shadow-lg md:mt-10"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            preload="metadata"
            muted={isMuted}
            playsInline
            loop
            onClick={handleTogglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
            aria-label={videoAriaLabel}
            className="h-full w-full cursor-pointer object-cover"
          />

          {/* Bottom-Right Minimalist Dark-Glass Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2"
          >
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
              aria-pressed={!isPlaying}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors duration-200 hover:bg-black/80 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:h-9 sm:w-9"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px] sm:h-4 sm:w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
              aria-pressed={!isMuted}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-black/65 px-3 font-sans text-[11.5px] font-medium text-white backdrop-blur-md transition-colors duration-200 hover:bg-black/80 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:h-9 sm:gap-2 sm:px-3.5 sm:text-[12.5px]"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Nyalakan Suara</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Matikan Suara</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
