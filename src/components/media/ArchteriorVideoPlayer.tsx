'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

export interface ArchteriorVideoPlayerProps {
  src: string;
  title: string;
  subtitle: string;
  id?: string;
  sectionClassName?: string;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function ArchteriorVideoPlayer({
  src,
  title,
  subtitle,
  id,
  sectionClassName = 'border-b border-[#E5E1DA] bg-[#FAF8F5] py-14 md:py-20 px-4 sm:px-6',
}: ArchteriorVideoPlayerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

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

        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          if (!userPausedRef.current) {
            video.play().catch(() => {
              setIsPlaying(false);
            });
            setIsPlaying(true);
          }
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: [0, 0.35, 0.5] }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const handlePlayPauseClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    togglePlay();
  };

  const handleMuteClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || hasError) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <section ref={sectionRef} id={id} className={sectionClassName}>
      <div className="mx-auto max-w-5xl">
        {/* Clean Centered Title & Subtitle (No Badge or Eyebrow) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <h2 className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl font-sans text-[14.5px] font-normal leading-relaxed text-[#635F5A] sm:text-[15.5px]">
            {subtitle}
          </p>
        </motion.div>

        {/* 16:9 Landscape Video Container */}
        <div className="relative mx-auto mt-8 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-950 shadow-lg md:mt-10">
          <video
            ref={videoRef}
            src={src}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onLoadedData={() => setHasError(false)}
            onError={() => {
              setIsPlaying(false);
              setHasError(true);
            }}
            aria-label={title}
            className="h-full w-full cursor-pointer object-cover"
          />

          {hasError && (
            <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
              <p className="max-w-md font-sans text-xs leading-relaxed text-neutral-300 sm:text-sm">
                Video tidak dapat dimuat saat ini. Pastikan file video tersedia
                dan berformat MP4 yang valid.
              </p>
            </div>
          )}

          {/* Minimalist Dark-Glass Controls */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePlayPauseClick}
              aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-2 font-sans text-xs text-white backdrop-blur-md transition hover:bg-black/80 sm:text-sm"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 shrink-0 translate-x-[0.5px] sm:h-4 sm:w-4" />
                  <span>Putar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleMuteClick}
              aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-2 font-sans text-xs text-white backdrop-blur-md transition hover:bg-black/80 sm:text-sm"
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
        </div>
      </div>
    </section>
  );
}
