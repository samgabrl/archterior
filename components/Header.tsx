'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import ArchteriorLogo from '@/components/ArchteriorLogo';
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
      ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#E5E1DA] py-3.5 shadow-[0_6px_24px_rgba(26,24,22,0.04)]'
      : 'bg-transparent py-5 sm:py-6'
    : isScrolled
      ? 'bg-[#1A1816]/95 backdrop-blur-md border-b border-white/[0.12] py-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.22)]'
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
                  ? 'border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:ring-[#1A1816]'
                  : 'border-white/25 bg-[#1A1816]/45 text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-white/10 focus-visible:ring-[#FFFFFF]'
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
                          ? 'font-medium text-[#1A1816]'
                          : 'text-[#635F5A] hover:text-[#1A1816]'
                        : isActive
                          ? 'font-medium text-[#FFFFFF]'
                          : 'text-[#D4D0CA] hover:text-[#FFFFFF]'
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
                          isLight ? 'bg-[#1A1816]' : 'bg-[#FFFFFF]'
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Center Column: New Archterior Wordmark Logo */}
          <div className="flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              aria-label="Archterior — Kembali ke Beranda"
              className={`shrink-0 rounded-sm px-1 py-1 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
                isLight
                  ? 'focus-visible:ring-[#1A1816] focus-visible:ring-offset-[#FAF8F5]'
                  : 'focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-[#1A1816]'
              }`}
            >
              <ArchteriorLogo variant={isLight ? 'dark' : 'light'} size="md" />
            </a>
          </div>

          {/* Right Column: Pengaduan & Saran Pill Button */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-[12px] font-medium tracking-[0.015em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:px-5 sm:py-2.5 sm:text-[13px] ${
                isLight
                  ? isContactActive
                    ? 'border border-[#1A1816] bg-[#1A1816] text-[#FFFFFF] focus-visible:ring-[#1A1816] focus-visible:ring-offset-[#FAF8F5]'
                    : 'border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:ring-[#1A1816] focus-visible:ring-offset-[#FAF8F5]'
                  : isContactActive
                    ? 'border border-[#FFFFFF] bg-[#FFFFFF] text-[#1A1816] focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-[#1A1816]'
                    : 'border border-white/25 bg-[#FFFFFF] text-[#1A1816] hover:bg-[#EAE6DF] focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-[#1A1816]'
              }`}
            >
              Pengaduan &amp; Saran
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
              className="absolute inset-0 bg-[#1A1816]/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 left-0 flex w-full max-w-[310px] flex-col justify-between border-r border-[#E5E1DA] bg-[#FAF8F5] p-6 text-[#1A1816] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-5">
                  <ArchteriorLogo variant="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Tutup menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors hover:border-[#1A1816]"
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
                        className={`flex items-center justify-between border-b border-[#E5E1DA] py-4 font-sans text-[16px] transition-colors ${
                          isActive
                            ? 'font-medium text-[#1A1816]'
                            : 'text-[#635F5A] hover:text-[#1A1816]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-[1.5px] w-5 bg-[#1A1816]" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#E5E1DA] pt-5">
                <p className="font-serif text-[19px] text-[#1A1816]">
                  Layanan Customer Care
                </p>
                <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#635F5A]">
                  Sampaikan kendala layanan, evaluasi desain, atau saran untuk
                  tim kurator Archterior.
                </p>
                <button
                  type="button"
                  onClick={() => handleLinkClick('contact')}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1A1816] px-5 py-3 font-sans text-[13.5px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#33302D]"
                >
                  <span>Pengaduan &amp; Saran</span>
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
