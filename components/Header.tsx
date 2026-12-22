'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import ArchteriorLogo from '@/components/ArchteriorLogo';
import type { DesignStyleId } from '@/components/PortfolioPage';
import { HEADER_NAV_LINKS } from '@/src/data/designers';

export type PageId = 'home' | 'designer' | 'services' | 'about' | 'contact';

interface HeaderProps {
  activeSection: PageId;
  onNavigate: (page: PageId) => void;
  onSelectStyleCategory?: (styleId: DesignStyleId) => void;
}

const ARCHTERIOR_WHATSAPP_URL = `https://wa.me/6285713647127?text=${encodeURIComponent('Halo Tim Archterior, saya ingin berkonsultasi mengenai rencana proyek interior saya dan mencari rekomendasi desainer yang sesuai.')}`;

const DESIGNER_STYLE_SUBMENU: readonly { id: DesignStyleId; label: string }[] = [
  { id: 'mid-century-contemporary', label: 'Mid-Century & Contemporary' },
  { id: 'neo-classic', label: 'Neo-Classic' },
  { id: 'tropical-minimalist', label: 'Tropical Minimalist' },
];

export default function Header({
  activeSection,
  onNavigate,
  onSelectStyleCategory,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [designersDropdownOpen, setDesignersDropdownOpen] = useState(false);
  const [mobileDesignersOpen, setMobileDesignersOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileDesignersOpen(false);
  };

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
        setMobileDesignersOpen(false);
        setDesignersDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageId) => {
    closeMobileMenu();
    setDesignersDropdownOpen(false);
    onNavigate(page);
  };

  const handleStyleClick = (styleId: DesignStyleId) => {
    closeMobileMenu();
    setDesignersDropdownOpen(false);
    if (onSelectStyleCategory) {
      onSelectStyleCategory(styleId);
      return;
    }
    onNavigate('designer');
  };

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-4 transition-all duration-300 sm:px-8 xl:px-10 ${
          isScrolled ? 'pt-2.5 sm:pt-3' : 'pt-4 sm:pt-5'
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto grid h-[62px] max-w-[1360px] grid-cols-[auto_1fr_auto] items-center gap-4 rounded-full border border-[#1A1816]/[0.07] px-5 transition-all duration-300 sm:h-[68px] sm:px-8 lg:grid-cols-[1fr_auto_1fr] xl:px-10 ${
            isScrolled
              ? 'bg-[#FFFFFF]/95 shadow-[0_12px_34px_rgba(26,24,22,0.12)] backdrop-blur-md'
              : 'bg-[#FFFFFF] shadow-[0_8px_28px_rgba(26,24,22,0.08)]'
          }`}
        >
          {/* Left Column: Archterior Wordmark Logo */}
          <div className="flex items-center justify-start">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              aria-label="Archterior - Kembali ke Beranda"
              className="shrink-0 rounded-sm py-1 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFFFF]"
            >
              <ArchteriorLogo variant="dark" size="md" />
            </a>
          </div>

          {/* Center Column: 5 Direct Desktop Nav Links (Designers with 3-Style Dropdown) */}
          <div className="flex items-center justify-center">
            <nav
              aria-label="Navigasi Utama"
              className="hidden items-center gap-6 lg:flex xl:gap-8"
            >
              {HEADER_NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                const isDesignersLink = link.id === 'designer';

                if (isDesignersLink) {
                  return (
                    <div
                      key={link.id}
                      className="relative"
                      onMouseEnter={() => setDesignersDropdownOpen(true)}
                      onMouseLeave={() => setDesignersDropdownOpen(false)}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.id);
                        }}
                        aria-haspopup="menu"
                        aria-expanded={designersDropdownOpen}
                        className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 font-sans text-[13px] tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:underline xl:text-[13.5px] ${
                          isActive
                            ? 'font-medium text-[#1A1816]'
                            : 'text-[#5C5752] hover:text-[#1A1816]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            designersDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                        {isActive && (
                          <motion.span
                            layoutId="headerActiveNavIndicator"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1A1816]"
                          />
                        )}
                      </a>

                      <AnimatePresence>
                        {designersDropdownOpen && (
                          <motion.div
                            role="menu"
                            aria-label="Submenu Gaya Desain"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{
                              duration: 0.18,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                          >
                            <div className="min-w-[240px] rounded-2xl border border-[#1A1816]/[0.08] bg-[#FFFFFF] p-2 shadow-[0_14px_36px_rgba(26,24,22,0.10)]">
                              {DESIGNER_STYLE_SUBMENU.map((styleItem) => (
                                <button
                                  key={styleItem.id}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => handleStyleClick(styleItem.id)}
                                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-sans text-[13px] text-[#5C5752] transition-colors hover:bg-[#F5F2EC] hover:text-[#1A1816] focus-visible:bg-[#F5F2EC] focus-visible:text-[#1A1816] focus-visible:outline-none"
                                >
                                  <span>{styleItem.label}</span>
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative shrink-0 whitespace-nowrap py-1 font-sans text-[13px] tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:underline xl:text-[13.5px] ${
                      isActive
                        ? 'font-medium text-[#1A1816]'
                        : 'text-[#5C5752] hover:text-[#1A1816]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="headerActiveNavIndicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1A1816]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Column: Desktop Consultation Action / Mobile Hamburger */}
          <div className="flex items-center justify-end">
            <a
              href={ARCHTERIOR_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Us melalui WhatsApp Archterior"
              className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#1A1816] px-5 py-2.5 font-sans text-[12.5px] font-medium text-[#FFFFFF] transition-[background-color,transform] duration-200 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 lg:inline-flex"
            >
              Contact Us
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5E1DA] bg-[#FAF8F5] text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] lg:hidden"
            >
              <Menu className="h-[18px] w-[18px] stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer (Opens from Right to match Right Hamburger) */}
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
              onClick={closeMobileMenu}
              className="absolute inset-0 bg-[#1A1816]/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[310px] flex-col overflow-y-auto border-l border-[#E5E1DA] bg-[#FAF8F5] p-6 text-[#1A1816] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-5">
                  <ArchteriorLogo variant="dark" size="sm" />
                  <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Tutup menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors hover:border-[#1A1816]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Navigasi Mobile" className="mt-6 flex flex-col">
                  {HEADER_NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    const isDesignersLink = link.id === 'designer';

                    return (
                      <div
                        key={link.id}
                        className="border-b border-[#E5E1DA]"
                      >
                        {isDesignersLink ? (
                          <>
                            <div className="flex items-center justify-between">
                              <a
                                href={link.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLinkClick(link.id);
                                }}
                                className={`flex flex-1 items-center gap-3 py-4 font-sans text-[16px] transition-colors ${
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
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileDesignersOpen((prev) => !prev)
                                }
                                aria-expanded={mobileDesignersOpen}
                                aria-controls="mobile-designers-submenu"
                                aria-label={
                                  mobileDesignersOpen
                                    ? 'Tutup sub-menu gaya desain'
                                    : 'Buka sub-menu gaya desain'
                                }
                                className="-mr-2 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#635F5A] transition-colors hover:bg-[#EFECE6] hover:text-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                              >
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    mobileDesignersOpen ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            </div>

                            <div
                              id="mobile-designers-submenu"
                              aria-hidden={!mobileDesignersOpen}
                              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                mobileDesignersOpen
                                  ? 'grid-rows-[1fr] opacity-100'
                                  : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="flex flex-col gap-1 pb-3 pl-4">
                                  {DESIGNER_STYLE_SUBMENU.map((styleItem) => (
                                    <button
                                      key={styleItem.id}
                                      type="button"
                                      tabIndex={mobileDesignersOpen ? 0 : -1}
                                      onClick={() =>
                                        handleStyleClick(styleItem.id)
                                      }
                                      className="cursor-pointer rounded-lg py-2 text-left font-sans text-[13.5px] text-[#635F5A] transition-colors hover:text-[#1A1816]"
                                    >
                                      {styleItem.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </>
                        ) : (
                          <a
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(link.id);
                            }}
                            className={`flex items-center justify-between py-4 font-sans text-[16px] transition-colors ${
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
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
