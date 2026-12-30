'use client';

import { type MouseEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { PageId } from '@/components/layout/Header';
import {
  MATCHMAKING_FAQS,
  MATCHMAKING_STEPS,
  SERVICE_CTA_TEXTURE,
} from '@/data/designers';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const INTERMEDIARY_BENEFITS = [
  {
    number: '01',
    title: 'Hemat Waktu Riset & Seleksi',
    description:
      'Alih-alih menelusuri ratusan akun media sosial dan menghubungi studio satu per satu, Anda langsung mendapatkan akses ke 18 desainer interior pilihan dengan portofolio proyek nyata.',
  },
  {
    number: '02',
    title: 'Hindari Ketidakcocokan Anggaran Sejak Awal',
    description:
      'Banyak proyek terhenti di tengah jalan karena ekspektasi anggaran tidak sejalan dengan skala kerja studio. Archterior menyelaraskan estimasi total proyek dan biaya jasa sejak langkah pertama.',
  },
  {
    number: '03',
    title: 'Rekomendasi Netral & Independen',
    description:
      'Archterior bukan studio desain internal. Kami bertindak sebagai pihak netral yang memprioritaskan kecocokan karakter ruang, kebutuhan sehari-hari, dan kenyamanan komunikasi Anda.',
  },
  {
    number: '04',
    title: 'Rincian Proyek Terstruktur Sebelum Konsultasi Awal',
    description:
      'Tim kami membantu merapikan kebutuhan properti, preferensi gaya, dan target jadwal Anda menjadi ringkasan kebutuhan proyek yang jelas agar obrolan awal dengan desainer jadi lebih terarah.',
  },
] as const;

const SERVICE_TIERS = [
  {
    id: 'cs-gratis',
    title: 'Layanan CS Archterior',
    surfaceClass: 'border-[#E5E1DA] bg-[#FFFFFF]',
    dividerClass: 'border-[#E5E1DA]',
    points: [
      'Tanya-tanya kebutuhan ruang dan anggaran proyek Anda.',
      'Rekomendasi desainer interior yang paling sesuai dengan karakter gaya pilihan.',
      'Penjadwalan meeting awal bersama tim CS Archterior.',
    ],
    note: 'Gratis tanpa biaya komitmen di awal.',
  },
  {
    id: 'desainer-berbayar',
    title: 'Konsultasi Langsung dengan Desainer',
    surfaceClass: 'border-[#DFDBD4] bg-[#F2EFEA]',
    dividerClass: 'border-[#DFDBD4]',
    points: [
      'Sesi konsultasi profesional langsung dengan prinsipal atau desainer interior pilihan.',
      'Pembahasan mendalam mengenai konsep ruang sesuai kebutuhan proyek.',
      'Penyusunan estimasi RAB dan penawaran resmi studio.',
    ],
    note: 'Berbayar sesuai tarif konsultasi dan skema penawaran masing-masing desainer.',
  },
] as const;

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(MATCHMAKING_FAQS[0].id);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const firstDotRef = useRef<HTMLDivElement | null>(null);
  const lastDotRef = useRef<HTMLDivElement | null>(null);
  const [timelineLineBounds, setTimelineLineBounds] = useState<{
    top: number;
    bottom: number;
  }>({ top: 107, bottom: 108 });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const timelineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const updateBounds = () => {
      const firstDot = firstDotRef.current;
      const lastDot = lastDotRef.current;
      if (!firstDot || !lastDot) return;

      const containerRect = container.getBoundingClientRect();
      const firstRect = firstDot.getBoundingClientRect();
      const lastRect = lastDot.getBoundingClientRect();
      if (containerRect.height === 0 || firstRect.height === 0 || lastRect.height === 0) {
        return;
      }

      const top = firstRect.top - containerRect.top + firstRect.height / 2;
      const lastCenterY = lastRect.top - containerRect.top + lastRect.height / 2;
      const bottom = Math.max(0, containerRect.height - lastCenterY);
      setTimelineLineBounds({ top, bottom });
    };

    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    observer.observe(container);
    window.addEventListener('resize', updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 80, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 80, damping: 24 });

  const bgX = useTransform(smoothMouseX, [-1, 1], [-7, 7]);
  const bgY = useTransform(smoothMouseY, [-1, 1], [-3, 3]);
  const fgX = useTransform(smoothMouseX, [-1, 1], [-15, 15]);
  const fgY = useTransform(smoothMouseY, [-1, 1], [-6, 6]);

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normalizedX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normalizedY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, normalizedX)));
    mouseY.set(Math.max(-1, Math.min(1, normalizedY)));
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1A1816]">
      {/* ====================================================================
          1. HERO OUR SERVICES (Bright Cream Editorial Banner + 5 Cutout Pieces)
      ==================================================================== */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative w-full overflow-x-clip border-b border-[#E5DFD5] bg-[#F3EFE6] text-[#1A1816]"
      >
        {/* Centered Title & Description */}
        <div className="relative z-20 mx-auto max-w-4xl px-6 pb-8 pt-32 text-center md:pb-10 md:pt-40 lg:pb-6 lg:pt-44">
          <div className="overflow-hidden pb-1">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
              className="font-serif text-[44px] leading-[1.08] tracking-[-0.02em] text-[#1A1816] sm:text-[56px] lg:text-[68px]"
            >
              Layanan Archterior
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-5 max-w-2xl font-sans text-[15px] leading-relaxed text-[#4A4642] sm:text-[16px]"
          >
            Proses pemilihan desainer yang dirancang untuk memangkas waktu
            riset, menjaga transparansi anggaran, dan memastikan kecocokan
            gaya sebelum Anda menandatangani kontrak desain.
          </motion.p>
        </div>

        {/* Desktop Panoramic Composition (5 Transparent Interior Cutouts) */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1480px] overflow-x-clip px-4 pb-6 md:block md:px-8 lg:pb-8 xl:-mt-16">
          <div className="flex w-full items-end">
            {/* Slot 1: Far Left (Tall Bird-of-Paradise, Slatted Walnut Wall, Arched Lamp & Cognac Chair) */}
            <motion.div
              initial={{ opacity: 0, x: -42, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex-none"
              style={{ width: '30.9%', marginLeft: '-0.86%' }}
            >
              <motion.div
                style={{ x: bgX, y: bgY }}
                className="will-change-transform"
              >
                <div
                  className="relative aspect-[2304/1728] w-full"
                  style={{ marginBottom: '-1.74%' }}
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_4d226db95db09b85__2___1__218666f0.webp"
                    alt="Sudut ruang santai dengan kursi kulit kognak, lampu lantai lengkung, dan panel kayu"
                    fill
                    priority
                    sizes="(min-width: 1480px) 460px, 31vw"
                    referrerPolicy="no-referrer"
                    className="object-contain object-bottom"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Slot 2: Left-Center Filler (Boucle Armchair, Terracotta Cushion & Brass Lamp) */}
            <motion.div
              initial={{ opacity: 0, x: -24, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="relative z-20 flex-none"
              style={{ width: '17.85%', marginLeft: '-4.97%' }}
            >
              <motion.div
                style={{ x: fgX, y: fgY }}
                className="will-change-transform"
              >
                <div
                  className="relative aspect-[2048/2048] w-full"
                  style={{ marginBottom: '-10.89%' }}
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_fd9345bf0e84c5ab__1___1__514f20cd.webp"
                    alt="Kursi berlengan boucle dengan bantal terakota dan meja samping travertine"
                    fill
                    priority
                    sizes="(min-width: 1480px) 265px, 18vw"
                    referrerPolicy="no-referrer"
                    className="object-contain object-bottom"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Slot 3: Center Low Profile (Boucle Pouf, Fluted Coffee Table, Blueprints & Wood Stool) */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex-none"
              style={{ width: '25.14%', marginLeft: '-3.44%' }}
            >
              <motion.div
                style={{ x: bgX, y: bgY }}
                className="will-change-transform"
              >
                <div
                  className="relative aspect-[2688/1512] w-full"
                  style={{ marginBottom: '-6.21%' }}
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_7221e3785cb8e69c__1__8a1f74ed.webp"
                    alt="Meja kopi kayu fluted dengan gulungan blueprint, pouf boucle, dan stool kayu"
                    fill
                    priority
                    sizes="(min-width: 1480px) 375px, 25vw"
                    referrerPolicy="no-referrer"
                    className="object-contain object-bottom"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Slot 4: Right-Center Filler (Travertine Drum Table & Olive Tree on Jute Rug) */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="relative z-20 flex-none"
              style={{ width: '14.91%', marginLeft: '-2.76%' }}
            >
              <motion.div
                style={{ x: fgX, y: fgY }}
                className="will-change-transform"
              >
                <div
                  className="relative aspect-[2048/2048] w-full"
                  style={{ marginBottom: '-3.76%' }}
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_fd9345bf0e84c5ab__2__e43298c8.webp"
                    alt="Meja drum travertine dengan buku dan tanaman zaitun di atas karpet goni"
                    fill
                    priority
                    sizes="(min-width: 1480px) 225px, 15vw"
                    referrerPolicy="no-referrer"
                    className="object-contain object-bottom"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Slot 5: Far Right (Cream Boucle Sofa, Amber Pendant Lamp, Monstera & Swatches) */}
            <motion.div
              initial={{ opacity: 0, x: 42, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex-none"
              style={{ width: '35.08%', marginLeft: '-11.57%' }}
            >
              <motion.div
                style={{ x: bgX, y: bgY }}
                className="will-change-transform"
              >
                <div
                  className="relative aspect-[2304/1728] w-full"
                  style={{ marginBottom: '-3.13%' }}
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_4d226db95db09b85__1___1__3deb587e.webp"
                    alt="Sofa boucle krem dengan lampu gantung kaca amber, monstera, dan palet warna"
                    fill
                    priority
                    sizes="(min-width: 1480px) 520px, 35vw"
                    referrerPolicy="no-referrer"
                    className="object-contain object-bottom"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Compact Composition (3 Primary Cutouts, Zero Horizontal Scroll) */}
        <div className="relative z-10 w-full overflow-x-clip px-2 pb-6 md:hidden">
          <div className="flex w-full items-end">
            <motion.div
              initial={{ opacity: 0, x: -22, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex-none"
              style={{ width: '39.03%', marginLeft: '-1.09%' }}
            >
              <div
                className="relative aspect-[2304/1728] w-full"
                style={{ marginBottom: '-1.74%' }}
              >
                <Image
                  src="/assets/services/Gemini_Generated_Image_4d226db95db09b85__2___1__218666f0.webp"
                  alt="Sudut ruang santai dengan kursi kulit kognak dan lampu lantai lengkung"
                  fill
                  priority
                  sizes="39vw"
                  referrerPolicy="no-referrer"
                  className="object-contain object-bottom"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="relative z-20 flex-none"
              style={{ width: '34.23%', marginLeft: '-4.2%' }}
            >
              <div
                className="relative aspect-[2688/1512] w-full"
                style={{ marginBottom: '-6.21%' }}
              >
                <Image
                  src="/assets/services/Gemini_Generated_Image_7221e3785cb8e69c__1__8a1f74ed.webp"
                  alt="Meja kopi kayu fluted dengan pouf boucle dan gulungan blueprint"
                  fill
                  priority
                  sizes="34vw"
                  referrerPolicy="no-referrer"
                  className="object-contain object-bottom"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 22, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex-none"
              style={{ width: '49.5%', marginLeft: '-16.1%' }}
            >
              <div
                className="relative aspect-[2304/1728] w-full"
                style={{ marginBottom: '-3.13%' }}
              >
                <Image
                  src="/assets/services/Gemini_Generated_Image_4d226db95db09b85__1___1__3deb587e.webp"
                  alt="Sofa boucle krem dengan lampu gantung kaca amber dan monstera"
                  fill
                  priority
                  sizes="50vw"
                  referrerPolicy="no-referrer"
                  className="object-contain object-bottom"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. SEKSI 01: MENGAPA MENGGUNAKAN REKOMENDASI INDEPENDEN
      ==================================================================== */}
      <section className="w-full border-b border-[#EAE5DC] bg-[#FDFCFA] py-20 text-[#1A1816] md:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          {/* Top 2-Column Editorial Header + Transparent Isometric Diorama */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[48%_minmax(0,1fr)] lg:gap-12">
            <div className="text-left">
              <motion.h2
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="font-serif text-[34px] leading-[1.12] tracking-[-0.015em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[48px]"
              >
                Mengapa Rekomendasi Pihak Ketiga Menghemat Waktu &amp; Anggaran
                Anda
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                className="mt-5 max-w-lg text-left font-sans text-[15px] leading-relaxed text-[#4A4642] sm:text-[15.5px]"
              >
                Memilih arsitek interior terbaik bukan sekadar melihat foto
                portofolio yang indah, melainkan menyesuaikan gaya desain, skala
                tim, metode kerja, dan realitas anggaran. Archterior hadir di
                sisi klien sebagai mitra independen agar setiap keputusan
                dimulai dengan informasi yang jernih.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.9,
                delay: 0.12,
                ease: EASE_OUT_EXPO,
              }}
              className="flex flex-col items-center justify-center lg:items-end"
            >
              <div className="w-full">
                <div className="services-diorama-float">
                  <Image
                    src="/assets/services/Gemini_Generated_Image_3ca7ba3ae5eb6a8a_07becf68.webp"
                    alt="Diorama interior ruang keluarga minimalis modern bernuansa krem, travertine, dan kayu walnut"
                    width={2304}
                    height={1728}
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="services-diorama-shadow mx-auto -mt-4 h-5 w-[62%] rounded-full bg-[#1A1816]/[0.08] blur-xl"
                />
              </div>
            </motion.div>
          </div>

          {/* Bottom Sharp Architectural 4-Column Hairline Grid */}
          <div className="mt-12 grid grid-cols-1 border-l border-t border-[#2A2724] md:mt-14 md:grid-cols-2 lg:grid-cols-4">
            {INTERMEDIARY_BENEFITS.map((benefit, index) => (
              <motion.article
                key={benefit.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.11,
                  ease: EASE_OUT_EXPO,
                }}
                className="group relative flex flex-col overflow-hidden rounded-none border-b border-r border-[#2A2724] bg-transparent transition-colors duration-300 hover:bg-[#F3EFE6]/75"
              >
                {/* Thin Top Bar: Number Left + Circular ArrowUpRight Right */}
                <div className="flex items-center justify-between border-b border-[#2A2724] px-6 py-3">
                  <span className="font-sans text-[12.5px] font-medium tracking-[0.06em] text-[#1A1816] tabular-nums transition-transform duration-300 group-hover:translate-x-1">
                    {benefit.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#2A2724] text-[#1A1816] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1A1816] group-hover:text-[#FFFFFF]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 group-hover:-translate-y-[1.5px] group-hover:translate-x-[1.5px]" />
                  </span>
                </div>

                {/* Main Content Area */}
                <div className="flex flex-1 flex-col p-6 pb-8 sm:p-7 sm:pb-10">
                  <h3 className="font-serif text-[22px] font-normal leading-[1.24] text-[#1A1816] transition-transform duration-300 group-hover:translate-x-0.5 sm:text-[23px]">
                    {benefit.title}
                  </h3>
                  <p className="mt-3.5 text-left font-sans text-[14.5px] leading-relaxed text-[#4A4642]">
                    {benefit.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#1A1816] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SEKSI 02: LIMA LANGKAH MENEMUKAN DESAINER (Editorial Vertical Timeline)
      ==================================================================== */}
      <section className="w-full bg-[#F6F3EC] py-20 text-[#1A1816] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          {/* Centered Editorial Section Heading (No Eyebrow, No Badge) */}
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="mx-auto max-w-2xl font-serif text-[32px] font-normal leading-[1.18] tracking-[0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]"
            >
              Lima Langkah Menemukan Desainer yang Tepat
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mx-auto mt-6 h-px w-28 origin-center bg-[#1A1816]/30"
            />
          </div>

          {/* 5-Step Vertical Editorial Timeline */}
          <div ref={timelineRef} className="relative mt-10 md:mt-6">
            {/* Single Continuous Scroll-Linked Timeline Rail (Desktop Only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[48%] hidden w-px -translate-x-1/2 md:block"
              style={{
                top: `${timelineLineBounds.top}px`,
                bottom: `${timelineLineBounds.bottom}px`,
              }}
            >
              <div className="h-full w-full bg-[#1A1816]/15" />
              <motion.div
                style={{ scaleY: timelineScaleY }}
                className="absolute inset-0 origin-top bg-[#1A1816]"
              />
            </div>

            {MATCHMAKING_STEPS.map((step, index) => {
              const isFirst = index === 0;
              const isLast = index === MATCHMAKING_STEPS.length - 1;

              return (
                <div
                  key={step.number}
                  className={`grid grid-cols-1 md:grid-cols-[44%_8%_48%] ${
                    !isLast ? 'pb-14 md:pb-0' : ''
                  }`}
                >
                  {/* Left Column (~44%): Transparent PNG Illustration (No Box, No Border, No Shadow) */}
                  <motion.div
                    initial={{ opacity: 0, x: -24, scale: 0.95 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                    className={`flex items-start justify-center ${
                      !isLast ? 'md:pb-6 lg:pb-8' : ''
                    }`}
                  >
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      width={960}
                      height={720}
                      sizes="(max-width: 768px) 88vw, 420px"
                      referrerPolicy="no-referrer"
                      className="h-auto w-full max-w-[340px] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] md:max-w-none"
                    />
                  </motion.div>

                  {/* Center Column (~8%): Solid Milestone Dot (Desktop Only) */}
                  <div
                    aria-hidden="true"
                    className="relative hidden md:block md:self-stretch"
                  >
                    <div
                      ref={isFirst ? firstDotRef : isLast ? lastDotRef : undefined}
                      className="absolute left-1/2 top-[102px] z-10 h-2.5 w-2.5 -translate-x-1/2 lg:top-[103px]"
                    >
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.45 }}
                        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                        className="block h-full w-full rounded-full bg-[#1A1816] ring-4 ring-[#1A1816]/10"
                      />
                    </div>
                  </div>

                  {/* Right Column (~48%): Editorial Serif Number, Title & Description */}
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`mt-5 md:mt-0 md:pt-[84px] ${
                      !isLast ? 'md:pb-6 lg:pb-8' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span className="shrink-0 font-serif text-[40px] font-light leading-none tracking-[-0.02em] text-[#1A1816] tabular-nums sm:text-[46px] lg:text-[48px]">
                        {step.number}
                      </span>
                      <h3 className="font-sans text-[16px] font-medium uppercase leading-snug tracking-[0.08em] text-[#1A1816] sm:text-[17px]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-4 font-sans text-[15px] leading-relaxed text-[#4A4642] sm:text-[15.5px]">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-10 flex justify-center"
          >
            <button
              type="button"
              onClick={() => onNavigate('designer')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A1816] px-6 py-3 font-sans text-[13.5px] font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98]"
            >
              <span>Mulai Pilih Desainer</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          SEKSI SKEMA LAYANAN: 2 TAHAP (GRATIS VS BERBAYAR)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#FAF8F5] py-20 text-[#1A1816] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="text-center font-serif text-[32px] font-normal leading-[1.18] tracking-[0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]"
          >
            Skema Layanan Archterior
          </motion.h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
            {SERVICE_TIERS.map((tier, index) => (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                className={`flex flex-col rounded-[24px] border p-7 sm:p-9 lg:p-10 ${tier.surfaceClass}`}
              >
                <h3 className="font-serif text-[25px] font-normal leading-[1.24] text-[#1A1816] sm:text-[28px]">
                  {tier.title}
                </h3>

                <ul
                  className={`mt-6 flex-1 space-y-4 border-t pt-6 font-sans text-[15px] leading-relaxed text-[#4A4642] sm:text-[15.5px] ${tier.dividerClass}`}
                >
                  {tier.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 stroke-[1.75] text-[#1A1816]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p
                  className={`mt-7 border-t pt-5 font-sans text-[14px] font-medium leading-relaxed text-[#1A1816] sm:text-[14.5px] ${tier.dividerClass}`}
                >
                  {tier.note}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. SEKSI 03: FAQ ACCORDION (4 Pertanyaan Utama)
      ==================================================================== */}
      <section className="bg-[#F2EFEA] py-24 text-[#1A1816]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Vertical Editorial Photo */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#E6E2DC]"
              >
                <motion.div
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.05, ease: EASE_OUT_EXPO }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/assets/services/Gemini_Generated_Image_6e5656a8fbf3e4de_4b3b1e5d.webp"
                    alt="Ilustrasi diskusi konsultasi desain interior di ruang keluarga bernuansa kayu hangat dan batu travertine"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-bottom"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Interactive 4-Item Accordion */}
            <div className="lg:col-span-7">
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="mb-8 font-serif text-[34px] leading-[1.15] text-[#1A1816] sm:text-[42px]"
              >
                Hal yang Sering Ditanyakan Klien
              </motion.h2>

              <div className="divide-y divide-[#E5E1DA] border-y border-[#E5E1DA]">
                {MATCHMAKING_FAQS.map((faq, index) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.08,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="py-5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-none"
                      >
                        <span className="font-serif text-[20px] leading-snug text-[#1A1816] transition-colors duration-300 group-hover:text-[#635F5A] sm:text-[22px]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                              : 'border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] group-hover:border-[#1A1816] group-hover:bg-[#1A1816] group-hover:text-[#FFFFFF]'
                          }`}
                        >
                          <span className="relative h-3.5 w-3.5">
                            <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                            <span
                              className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isOpen
                                  ? 'rotate-90 scale-y-0 opacity-0'
                                  : 'rotate-0 scale-y-100 opacity-100'
                              }`}
                            />
                          </span>
                        </span>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className={`pr-10 pt-3.5 font-sans text-[15px] leading-relaxed text-[#635F5A] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? 'translate-y-0' : '-translate-y-2'
                            }`}
                          >
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  delay: 0.2,
                  ease: EASE_OUT_EXPO,
                }}
                onClick={() => onNavigate('contact')}
                className="group mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-[#1A1816]/40 pb-1.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all duration-200 hover:border-[#1A1816] active:scale-[0.98]"
              >
                <span>Masih ada pertanyaan? Hubungi Kami</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SEKSI 04: CTA BANNER
      ==================================================================== */}
      <section className="bg-[#FAF8F5] px-6 py-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="group relative mx-auto my-16 max-w-7xl overflow-hidden rounded-[32px] bg-[#1A1816] px-7 py-12 text-[#FAF8F5] sm:px-12 md:py-16 lg:px-16"
        >
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <motion.div
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1.02 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
              className="relative h-full w-full"
            >
              <Image
                src={SERVICE_CTA_TEXTURE}
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                referrerPolicy="no-referrer"
                className="object-cover opacity-15 transition-transform duration-1000 ease-out group-hover:scale-105"
              />
            </motion.div>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(26, 24, 22, 0.94) 0%, rgba(26, 24, 22, 0.86) 60%, rgba(26, 24, 22, 0.78) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-10">
            <div className="max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                className="font-serif text-[34px] leading-[1.14] text-[#FAF8F5] text-balance sm:text-[42px] lg:text-[44px]"
              >
                Siap Memulai Proyek Interior Anda?
              </motion.h2>
            </div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: 0.22,
                ease: EASE_OUT_EXPO,
              }}
              onClick={() => onNavigate('designer')}
              className="group/btn inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-4 font-sans text-[15px] font-medium text-[#1A1816] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAE6DF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <span>Jelajahi Desainer</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover/btn:translate-x-1.5" />
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
