'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import ArchteriorLogo from '@/components/ArchteriorLogo';
import type { PageId } from '@/components/Header';
import {
  sanitizeEmailInput,
  scrollAndFocusElement,
  validateEmail,
} from '@/src/utils/formValidation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const FOOTER_SERVICES_LINKS: { label: string; target: PageId }[] = [
  { label: 'Pemilihan Desainer Sesuai Gaya dan Anggaran', target: 'services' },
  { label: 'Rekomendasi Desainer', target: 'designer' },
  { label: 'Konsultasi Awal', target: 'services' },
  { label: 'Support & Feedback', target: 'contact' },
];

const FOOTER_COMPANY_LINKS: { label: string; target: PageId; href: string }[] = [
  { label: 'Home', target: 'home', href: '#home' },
  { label: 'About Us', target: 'about', href: '#about' },
  { label: 'Designers', target: 'designer', href: '#designer' },
  { label: 'Our Services', target: 'services', href: '#service' },
  { label: 'Support & Feedback', target: 'contact', href: '#pengaduan' },
];

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    icon: Facebook,
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com',
    icon: Twitter,
  },
  {
    name: 'Instagram',
    ariaLabel: 'Instagram Archterior',
    href: 'https://www.instagram.com/archterior.design_?dmpr=MWhkd2d0a2p2OTlxNg==',
    icon: Instagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: Linkedin,
  },
] as const;

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = sanitizeEmailInput(email);
    setEmail(cleaned);
    const error = validateEmail(cleaned);
    if (error) {
      setEmailError(error);
      setSubscribedEmail(null);
      scrollAndFocusElement('footer-newsletter-email');
      return;
    }
    setEmailError(null);
    setSubscribedEmail(cleaned);
    setEmail('');
  };

  return (
    <footer className="bg-[#1A1816] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-14 lg:pb-14 lg:pt-24">
        {/* Zona Atas: Headline Saja di Sisi Kiri (Sisi Kanan Dikosongkan) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="pb-12 sm:pb-14 lg:pb-16"
        >
          <h2 className="max-w-3xl font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#FFFFFF] text-balance sm:text-[42px] lg:text-[48px]">
            <span className="block font-normal">Mewujudkan Ruang yang Terasa</span>
            <span className="block italic">
              Nyaman, Fungsional &amp; Sesuai Karakter Anda
            </span>
          </h2>
        </motion.div>

        {/* Zona Tengah: Grid 4 Kolom Berbatas Garis Tipis */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.12] border-y border-white/[0.12] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.12]">
          {/* Kolom 1: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0, ease: EASE_OUT_EXPO }}
            className="py-9 sm:border-b sm:border-white/[0.12] sm:pr-8 lg:border-b-0 lg:py-11 lg:pr-8"
          >
            <h3 className="font-sans text-[15px] font-medium text-[#FFFFFF]">
              Kontak
            </h3>
            <ul className="mt-5 space-y-3.5 font-sans text-[13.5px] font-normal leading-relaxed text-[#E8E3DC]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#D6B499]"
                  aria-hidden="true"
                />
                <span>
                  Jl. Slamet Riyadi No. 248, Sriwedari, Laweyan, Surakarta,
                  Jawa Tengah
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 stroke-[1.5] text-[#D6B499]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:archterior.design@gmail.com"
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#FFFFFF]"
                >
                  archterior.design@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 stroke-[1.5] text-[#D6B499]"
                  aria-hidden="true"
                />
                <a
                  href="https://wa.me/6285713647127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block tabular-nums transition-all duration-200 hover:translate-x-1 hover:text-[#FFFFFF]"
                >
                  +62 857 1364 7127
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Kolom 2: Services */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="py-9 sm:border-b sm:border-l sm:border-white/[0.12] sm:pl-8 lg:border-b-0 lg:border-l-0 lg:px-8 lg:py-11"
          >
            <h3 className="font-sans text-[15px] font-medium text-[#FFFFFF]">
              Layanan
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[13.5px]">
              {FOOTER_SERVICES_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="cursor-pointer text-left text-[#E8E3DC] transition-all duration-200 hover:translate-x-1 hover:text-[#D6B499] focus-visible:text-[#FFFFFF] focus-visible:outline-none"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Kolom 3: Company */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="py-9 sm:pr-8 lg:px-8 lg:py-11"
          >
            <h3 className="font-sans text-[15px] font-medium text-[#FFFFFF]">
              Company
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[13.5px]">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.target);
                    }}
                    className="inline-block text-[#FAF8F5] transition-all duration-200 hover:translate-x-1 hover:text-[#D6B499] focus-visible:text-[#FFFFFF] focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Kolom 4: News Letter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="py-9 sm:border-l sm:border-white/[0.12] sm:pl-8 lg:border-l-0 lg:py-11 lg:pl-8"
          >
            <h3 className="font-sans text-[15px] font-medium text-[#FFFFFF]">
              News Letter
            </h3>
            <p className="mt-5 font-sans text-[13.5px] leading-relaxed text-[#D4CFC7]">
              Tetap terinspirasi dengan tren interior dan pilihan desain
              terbaru.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-5"
            >
              <div
                className={`flex items-center rounded-full border bg-transparent p-1.5 pl-4 transition-colors ${
                  emailError
                    ? 'border-red-500 focus-within:border-red-500'
                    : 'border-white/25 focus-within:border-white/60'
                }`}
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email untuk pembaruan Archterior
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    const cleaned = sanitizeEmailInput(e.target.value);
                    setEmail(cleaned);
                    if (emailError) {
                      setEmailError(validateEmail(cleaned) ?? null);
                    }
                  }}
                  onBlur={(e) => {
                    const cleaned = sanitizeEmailInput(e.target.value);
                    if (cleaned) {
                      setEmailError(validateEmail(cleaned) ?? null);
                    }
                  }}
                  aria-invalid={Boolean(emailError)}
                  placeholder="Masukkan alamat email Anda"
                  className="min-w-0 flex-1 bg-transparent font-sans text-[13px] text-[#FFFFFF] placeholder:text-[#C4BEB6] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Daftar newsletter"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#1A1816] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#EAE6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
                >
                  <ArrowRight className="h-4 w-4 stroke-[2]" />
                </button>
              </div>

              {emailError && (
                <p className="mt-2 font-sans text-[12px] text-red-400">
                  {emailError}
                </p>
              )}
              {subscribedEmail && (
                <p className="mt-2 font-sans text-[12px] text-[#D8D3CE]">
                  Terima kasih, {subscribedEmail} telah terdaftar.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Zona Bawah: Oversized Logo Putih Kiri (~65%) & Social Media Kanan (~35%) */}
        <div className="mt-12 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          {/* Sisi Kiri (~65%): Oversized White Archterior Logo */}
          <div className="w-full overflow-hidden lg:w-[65%]">
            <motion.div
              initial={{ y: '42%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                aria-label="Archterior - Kembali ke Beranda"
                className="block w-full max-w-[780px] transition-all duration-200 hover:translate-x-1 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#1A1816]"
              >
                <ArchteriorLogo variant="light" size="fluid" />
              </a>
            </motion.div>
          </div>

          {/* Sisi Kanan (~35%): Social Media & Copyright */}
          <div className="w-full lg:w-[35%] lg:max-w-[360px]">
            <h3 className="font-sans text-[14.5px] font-semibold text-[#FFFFFF]">
              Social Media
            </h3>

            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => {
                const { name, href, icon: Icon } = item;
                const label = 'ariaLabel' in item ? item.ariaLabel : name;
                return (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FFFFFF] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <Icon className="h-4 w-4 stroke-[1.75]" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/[0.12] pt-4">
              <p className="font-sans text-[12.5px] text-[#D4CFC7]">
                © 2027 Archterior. Seluruh Hak Cipta Dilindungi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
