'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { HEADER_NAV_LINKS } from '@/src/data/designers';

export type PageId = 'home' | 'designer' | 'services' | 'about' | 'contact';

interface HeaderProps {
  activeSection: PageId;
  theme?: 'dark' | 'light';
  onNavigate: (page: PageId) => void;
}

export default function Header({
  activeSection,
  theme = 'light',
  onNavigate,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const headerBarClasses = isLight
    ? isScrolled
      ? 'bg-[#F7F4EF]/88 backdrop-blur-md border-b border-[#231F1D]/[0.08] py-3.5 shadow-[0_6px_24px_rgba(35,31,29,0.04)]'
      : 'bg-transparent py-5 sm:py-6'
    : isScrolled
      ? 'bg-[#4A3A34]/95 backdrop-blur-md border-b border-[#EBD7BE]/15 py-3.5 shadow-[0_8px_28px_rgba(32,22,18,0.22)]'
      : 'bg-transparent py-5 sm:py-6';

  const isContactActive = activeSection === 'contact';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBarClasses}`}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:gap-6 sm:px-8 lg:px-12">
          {/* Left Column: 5 Nav Links (Desktop) / Hamburger (Mobile) */}
          <div className="flex min-w-0 items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 lg:hidden ${
                isLight
                  ? 'border-[#231F1D]/15 bg-white/75 text-[#231F1D] hover:border-[#231F1D]/35 hover:bg-white focus-visible:ring-[#231F1D]'
                  : 'border-[#F9F2E4]/30 bg-[#4A3A34]/40 text-[#F9F2E4] hover:border-[#D0AE92] hover:bg-[#F9F2E4]/10 focus-visible:ring-[#D0AE92]'
              }`}
            >
              <Menu className="h-[18px] w-[18px] stroke-[1.75]" />
            </button>

            <nav
              aria-label="Navigasi Utama"
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {HEADER_NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative shrink-0 whitespace-nowrap py-1 font-sans text-[13px] tracking-[0.015em] transition-colors duration-200 focus-visible:outline-none focus-visible:underline xl:text-[13.5px] ${
                      isLight
                        ? isActive
                          ? 'font-medium text-[#231F1D]'
                          : 'text-[#231F1D]/75 hover:text-[#231F1D]'
                        : isActive
                          ? 'font-medium text-[#F9F2E4]'
                          : 'text-[#F9F2E4]/80 hover:text-[#D0AE92]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="archterior-nav-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                          isLight ? 'bg-[#231F1D]' : 'bg-[#D0AE92]'
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Center Column: ARCHTERIOR Wordmark */}
          <div className="flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              aria-label="ARCHTERIOR — Kembali ke Beranda"
              className={`shrink-0 whitespace-nowrap rounded-sm px-1 font-serif text-[18px] font-normal uppercase tracking-[0.22em] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 sm:text-[21px] xl:text-[22px] ${
                isLight
                  ? 'text-[#231F1D] focus-visible:ring-[#231F1D] focus-visible:ring-offset-[#F7F4EF]'
                  : 'text-[#F9F2E4] focus-visible:ring-[#D0AE92] focus-visible:ring-offset-[#4A3A34]'
              }`}
            >
              ARCHTERIOR
            </a>
          </div>

          {/* Right Column: Contact Us Pill Button */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-[12px] font-medium tracking-[0.015em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:px-5 sm:py-2.5 sm:text-[13px] ${
                isLight
                  ? isContactActive
                    ? 'border border-[#231F1D] bg-[#231F1D] text-[#F7F4EF] focus-visible:ring-[#231F1D] focus-visible:ring-offset-[#F7F4EF]'
                    : 'border border-[#231F1D]/12 bg-white/95 text-[#231F1D] shadow-[0_2px_10px_rgba(35,31,29,0.05)] hover:border-[#231F1D] hover:bg-[#231F1D] hover:text-[#F7F4EF] focus-visible:ring-[#231F1D] focus-visible:ring-offset-[#F7F4EF]'
                  : isContactActive
                    ? 'border border-[#F9F2E4] bg-[#F9F2E4] text-[#231F1D] focus-visible:ring-[#F9F2E4] focus-visible:ring-offset-[#4A3A34]'
                    : 'border border-[#F9F2E4]/25 bg-[#F9F2E4] text-[#231F1D] shadow-[0_4px_16px_rgba(24,16,13,0.18)] hover:bg-[#EBD7BE] focus-visible:ring-[#F9F2E4] focus-visible:ring-offset-[#4A3A34]'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer (Opens from Left to match Left Hamburger) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi ARCHTERIOR"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#231F1D]/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 left-0 flex w-full max-w-[310px] flex-col justify-between border-r border-[#231F1D]/10 bg-[#F7F4EF] p-6 text-[#231F1D] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#231F1D]/10 pb-5">
                  <span className="font-serif text-[19px] uppercase tracking-[0.2em] text-[#231F1D]">
                    ARCHTERIOR
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Tutup menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#231F1D]/15 bg-white text-[#231F1D] transition-colors hover:border-[#231F1D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Navigasi Mobile" className="mt-6 flex flex-col">
                  {HEADER_NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.id);
                        }}
                        className={`flex items-center justify-between border-b border-[#231F1D]/[0.08] py-4 font-sans text-[16px] transition-colors ${
                          isActive
                            ? 'font-medium text-[#231F1D]'
                            : 'text-[#5C524B] hover:text-[#231F1D]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-[1.5px] w-5 bg-[#231F1D]" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#231F1D]/10 pt-5">
                <p className="font-serif text-[19px] text-[#231F1D]">
                  Mulai Proyek Ruang Anda
                </p>
                <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#6E655E]">
                  Diskusikan kebutuhan desain dan anggaran bersama tim kurator
                  Archterior.
                </p>
                <button
                  type="button"
                  onClick={() => handleLinkClick('contact')}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231F1D] px-5 py-3 font-sans text-[13.5px] font-medium text-[#F7F4EF] transition-colors hover:bg-[#3A322E]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
