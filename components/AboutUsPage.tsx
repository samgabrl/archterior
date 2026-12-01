'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';
import type { PageId } from '@/components/Header';
import {
  ABOUT_HERO_IMAGE,
  ABOUT_PHILOSOPHY_IMAGE,
  CURATION_PILLARS,
  CURATORIAL_TEAM,
  HERO_BG_IMAGE,
} from '@/src/data/designers';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#F9F2E4] text-[#4A3A34]"
    >
      {/* ====================================================================
          1. ASYMMETRIC EDITORIAL HERO & PLATFORM PHILOSOPHY
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.18em] text-[#A8836C]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-colors duration-200 hover:text-[#4A3A34] focus-visible:outline-none focus-visible:underline"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#D0AE92]">
            /
          </span>
          <span className="text-[#4A3A34]">Tentang Kami</span>
        </nav>

        <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left & Center Hero Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="mb-3 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A8836C]">
              TENTANG ARCHTERIOR
            </p>
            <h1 className="mb-8 font-serif text-[38px] leading-[1.1] tracking-[-0.01em] text-[#4A3A34] text-balance sm:text-[48px] xl:text-[54px]">
              Penengah Independen antara Pemilik Proyek dan Prinsipal Desain
              Interior Indonesia
            </h1>

            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-4 border-b border-[#D0AE92]/50 pb-3 font-sans text-[13px] font-medium leading-snug text-[#4A3A34]">
                  Platform Kurasi &amp; Matchmaking — Indonesia
                </p>
                <p className="font-sans text-[14.5px] leading-relaxed text-[#77574A]">
                  Archterior lahir dari kebutuhan nyata para pemilik hunian dan
                  pelaku usaha yang kesulitan menemukan arsitek interior yang
                  selaras secara estetika maupun kapasitas anggaran. Kami bukan
                  studio desain internal, melainkan kurator independen yang
                  menghubungkan Anda secara objektif dengan 8 prinsipal terbaik
                  di Indonesia.
                </p>
              </div>

              <div className="md:col-span-7">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[28px] bg-[#EBD7BE]/50 shadow-sm">
                  <Image
                    src={HERO_BG_IMAGE}
                    alt="Ruang interior arsitektural kontemporer bernuansa hangat pilihan kurator ARCHTERIOR"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 520px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Philosophy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.52,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-4 lg:mt-16"
          >
            <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#EBD7BE]/50">
              <Image
                src={ABOUT_PHILOSOPHY_IMAGE}
                alt="Detail pintu kayu ek dan tekstur dinding hangat bergaya minimalis kontemporer"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#A8836C]">
              01. FILOSOFI KURASI
            </p>
            <h2 className="mb-3 mt-1 font-serif text-[28px] leading-tight text-[#4A3A34] sm:text-[32px]">
              Kecocokan yang Tepat Adalah Fondasi Ruang Terbaik
            </h2>
            <p className="font-sans text-[14.5px] leading-relaxed text-[#77574A]">
              Setiap prinsipal memiliki kepekaan material, skala eksekusi, dan
              karakter estetika yang unik. Tugas Archterior adalah memastikan
              pertemuan antara visi klien dan kompetensi desainer terjadi secara
              jujur, transparan, dan saling menghargai.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. SEKSI 02: TIGA PILAR KURASI ARCHTERIOR
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-10 border-t border-[#D0AE92]/40 py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-[#A8836C]">
              02. STANDAR SELEKSI
            </p>
            <h2 className="mb-4 mt-2 font-serif text-[32px] leading-tight text-[#4A3A34] sm:text-[36px]">
              Tiga Pilar Kurasi Archterior
            </h2>
            <p className="font-sans text-[14.5px] leading-relaxed text-[#77574A]">
              Kriteria objektif yang kami terapkan untuk mengkurasi setiap
              prinsipal dalam direktori kami serta merumuskan rekomendasi bagi
              setiap klien.
            </p>
          </div>

          <div className="divide-y divide-[#D0AE92]/50 lg:col-span-8">
            {CURATION_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="py-6 first:pt-0 last:pb-0 sm:py-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-[12px] font-medium tracking-[0.18em] text-[#A8836C] tabular-nums">
                    {pillar.code}.
                  </span>
                  <h3 className="font-serif text-[24px] leading-snug text-[#4A3A34]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-[#77574A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SEKSI 03: TIM KURATOR PLATFORM
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="my-12 rounded-[32px] border border-[#D0AE92]/30 bg-[#EBD7BE]/45 p-8 md:p-14">
          <div className="text-center">
            <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A8836C]">
              03. TIM KURATOR ARCHTERIOR
            </p>
            <h2 className="mx-auto mb-5 mt-2 max-w-2xl font-serif text-[34px] leading-[1.12] text-[#4A3A34] text-balance sm:text-[44px]">
              Dibalik Setiap Rekomendasi Prinsipal yang Presisi
            </h2>

            <div className="relative mx-auto mb-5 h-16 max-w-md overflow-hidden rounded-full border border-[#D0AE92]/40 bg-[#4A3A34]/10">
              <Image
                src={ABOUT_HERO_IMAGE}
                alt="Suasana kerja dan diskusi kuratorial ARCHTERIOR"
                fill
                sizes="448px"
                referrerPolicy="no-referrer"
                className="object-cover object-[50%_58%]"
              />
            </div>

            <p className="mx-auto mb-12 max-w-xl font-sans text-[14.5px] leading-relaxed text-[#77574A]">
              Tim penasihat dan kurator independen kami mendampingi Anda dari
              penyusunan brief hingga pertemuan awal bersama prinsipal pilihan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CURATORIAL_TEAM.map((member) => (
              <article key={member.id} className="group">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-[#D0AE92]/25">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="pt-4">
                  <h3 className="font-serif text-[22px] leading-snug text-[#4A3A34]">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-[#77574A]">
                    {member.role}
                  </p>
                  <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-[#77574A]/90">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. SEKSI 04: DARK EDITORIAL CTA CARD
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-12">
        <div className="relative overflow-hidden rounded-[32px] bg-[#4A3A34] p-8 text-[#F9F2E4] md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20"
            style={{
              background:
                'radial-gradient(circle, #D0AE92 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
                04. MULAI PENCOCOKAN ANDA
              </p>
              <h2 className="mb-4 mt-2 font-serif text-[34px] leading-tight text-[#F9F2E4] text-balance sm:text-[44px]">
                Temukan Prinsipal yang Selaras dengan Ruang Anda
              </h2>
              <p className="font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE] sm:text-[16px]">
                Bagikan kebutuhan proyek dan estimasi anggaran Anda—tim kurator
                Archterior siap menghubungkan Anda dengan desainer interior
                terbaik secara gratis.
              </p>
            </div>

            <div className="flex w-full flex-col items-start gap-6 lg:w-auto lg:items-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-8 py-4 font-sans text-[15px] font-medium text-[#F9F2E4] shadow-[0_12px_30px_rgba(24,16,13,0.34)] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <span>Mulai Konsultasi Pencocokan</span>
                <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="cursor-pointer whitespace-nowrap rounded-full border border-[#EBD7BE]/30 px-4 py-1.5 font-sans text-[12px] uppercase tracking-wider text-[#EBD7BE] transition-colors duration-200 hover:border-[#F9F2E4] hover:bg-[#F9F2E4]/10 hover:text-[#F9F2E4]"
                  >
                    Direktori Arsitek
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="cursor-pointer whitespace-nowrap rounded-full border border-[#EBD7BE]/30 px-4 py-1.5 font-sans text-[12px] uppercase tracking-wider text-[#EBD7BE] transition-colors duration-200 hover:border-[#F9F2E4] hover:bg-[#F9F2E4]/10 hover:text-[#F9F2E4]"
                  >
                    Cara Kerja
                  </button>
                </div>

                <div
                  aria-label="Archterior Curated Matchmaking"
                  className="relative flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#EBD7BE]/25 bg-[#F9F2E4]/[0.04]"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full p-1"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="archterior-seal-circle"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text
                      fill="#EBD7BE"
                      fontSize="8.0"
                      fontWeight="500"
                      letterSpacing="2.2"
                    >
                      <textPath href="#archterior-seal-circle" startOffset="0%">
                        ARCHTERIOR • CURATED MATCH •
                      </textPath>
                    </text>
                  </svg>
                  <Compass
                    aria-hidden="true"
                    className="absolute h-4 w-4 stroke-[1.5] text-[#D0AE92]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
