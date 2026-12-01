'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import ArchteriorLogo from '@/components/ArchteriorLogo';
import { NAV_LINKS } from '@/src/data/designers';

export type PageId = 'home' | 'portfolio' | 'services' | 'about' | 'contact';

interface HeaderProps {
  activeSection: PageId;
  theme?: 'dark' | 'light';
  onNavigate: (page: PageId) => void;
}

export default function Header({
  activeSection,
  theme = 'dark',
  onNavigate,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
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
      ? 'bg-[#F9F2E4]/95 backdrop-blur-md border-b border-[#D0AE92]/35 py-3.5 shadow-[0_8px_24px_rgba(74,58,52,0.06)]'
      : 'bg-[#F9F2E4]/90 backdrop-blur-sm py-5 sm:py-6'
    : isScrolled
      ? 'bg-[#4A3A34]/95 backdrop-blur-md border-b border-[#EBD7BE]/15 py-3.5 shadow-[0_8px_28px_rgba(32,22,18,0.22)]'
      : 'bg-transparent py-5 sm:py-6';

  const isContactActive = activeSection === 'contact';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBarClasses}`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-14">
          {/* Left Brand Area: Wordmark + Thin Divider + Matchmaking Subtitle */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`group flex shrink-0 items-center gap-3.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
              isLight
                ? 'focus-visible:ring-[#A8836C] focus-visible:ring-offset-[#F9F2E4]'
                : 'focus-visible:ring-[#D0AE92] focus-visible:ring-offset-[#4A3A34]'
            }`}
            aria-label="ARCHTERIOR — Curated Interior Architect Matchmaking"
          >
            <ArchteriorLogo
              variant={isLight ? 'dark' : 'light'}
              size="md"
              className="transition-opacity duration-200 group-hover:opacity-85"
            />
            <span
              aria-hidden="true"
              className={`hidden h-5 w-px shrink-0 xl:block ${
                isLight ? 'bg-[#4A3A34]/25' : 'bg-[#F9F2E4]/30'
              }`}
            />
            <span
              className={`hidden whitespace-nowrap font-sans text-[10.5px] font-normal uppercase tracking-[0.17em] xl:block ${
                isLight ? 'text-[#77574A]' : 'text-[#EBD7BE]'
              }`}
            >
              CURATED INTERIOR ARCHITECT MATCHMAKING
            </span>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-1.5 font-sans text-[14.5px] tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none ${
                    isLight
                      ? isActive
                        ? 'font-medium text-[#4A3A34]'
                        : 'text-[#4A3A34]/80 hover:text-[#A8836C] focus-visible:text-[#A8836C]'
                      : isActive
                        ? 'font-medium text-[#F9F2E4]'
                        : 'text-[#F9F2E4]/85 hover:text-[#D0AE92] focus-visible:text-[#D0AE92]'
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
                        isLight ? 'bg-[#A8836C]' : 'bg-[#D0AE92]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Area: Primary Pill CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`hidden shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 font-sans text-[13.5px] font-medium tracking-[0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 lg:inline-flex ${
                isLight
                  ? isContactActive
                    ? 'bg-[#4A3A34] text-[#F9F2E4] ring-2 ring-[#A8836C]/50'
                    : 'bg-[#4A3A34] text-[#F9F2E4] hover:bg-[#77574A] focus-visible:ring-[#A8836C]'
                  : isContactActive
                    ? 'bg-[#D0AE92] text-[#4A3A34]'
                    : 'bg-[#A8836C] text-[#F9F2E4] hover:bg-[#77574A] focus-visible:ring-[#F9F2E4]'
              }`}
            >
              <span>Konsultasi Brief</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className={`flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 lg:hidden ${
                isLight
                  ? 'border-[#4A3A34]/35 text-[#4A3A34] hover:border-[#A8836C] hover:bg-[#4A3A34]/5 hover:text-[#A8836C] focus-visible:ring-[#A8836C]'
                  : 'border-[#F9F2E4]/35 text-[#F9F2E4] hover:border-[#D0AE92] hover:bg-[#F9F2E4]/10 hover:text-[#D0AE92] focus-visible:ring-[#D0AE92]'
              }`}
            >
              <Menu className="h-[18px] w-[18px] stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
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
              className="absolute inset-0 bg-[#2C211D]/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[320px] flex-col justify-between border-l border-[#EBD7BE]/15 bg-[#4A3A34] p-7 text-[#F9F2E4] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EBD7BE]/15 pb-6">
                  <ArchteriorLogo variant="light" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Tutup menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F9F2E4]/25 text-[#F9F2E4] transition-colors hover:border-[#D0AE92] hover:text-[#D0AE92]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-5 font-sans text-[10px] uppercase tracking-[0.18em] text-[#D0AE92]">
                  Curated Interior Architect Matchmaking
                </p>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.id);
                        }}
                        className={`flex items-center justify-between border-b border-[#EBD7BE]/10 py-3.5 text-[17px] transition-colors ${
                          isActive
                            ? 'font-medium text-[#D0AE92]'
                            : 'text-[#F9F2E4] hover:text-[#D0AE92]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-[1.5px] w-6 bg-[#D0AE92]" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#EBD7BE]/15 pt-6">
                <p className="font-serif text-[18px] text-[#F9F2E4]">
                  Temukan Prinsipal Tepat
                </p>
                <p className="mt-1 text-[13px] text-[#EBD7BE]/85">
                  Kirim brief ruang &amp; anggaran Anda untuk kurasi rekomendasi
                  arsitek gratis.
                </p>
                <button
                  type="button"
                  onClick={() => handleLinkClick('contact')}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A8836C] px-5 py-3 text-[14px] font-medium text-[#F9F2E4] transition-colors hover:bg-[#77574A]"
                >
                  <span>Konsultasi Brief</span>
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
