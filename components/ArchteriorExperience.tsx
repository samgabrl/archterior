'use client';

import { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import Header, { type PageId } from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HomeAboutIntroSection from '@/components/HomeAboutIntroSection';
import StudioSections from '@/components/StudioSections';
import PortfolioPage, { type DesignStyleId } from '@/components/PortfolioPage';
import ServicesPage from '@/components/ServicesPage';
import AboutUsPage from '@/components/AboutUsPage';
import ConsultationPage from '@/components/ConsultationPage';
import DesignerDetailModal from '@/components/DesignerDetailModal';
import DesignerBriefModal from '@/components/DesignerBriefModal';
import PortfolioGalleryModal from '@/components/PortfolioGalleryModal';
import IntroPreloader from '@/components/IntroPreloader';
import Footer from '@/components/Footer';
import type { Designer } from '@/src/data/designers';

const HASH_TO_PAGE: Record<string, PageId> = {
  '#home': 'home',
  '#about': 'about',
  '#tentang-kami': 'about',
  '#designer': 'designer',
  '#direktori': 'designer',
  '#gaya-desain': 'designer',
  '#service': 'services',
  '#cara-kerja': 'services',
  '#contact': 'contact',
  '#konsultasi': 'contact',
  '#konsultasi-gratis': 'contact',
  '#pengaduan': 'contact',
  '#pengaduan-saran': 'contact',
  '#customer-care': 'contact',
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#home',
  about: '#about',
  designer: '#designer',
  services: '#service',
  contact: '#pengaduan',
};

const PAGE_MOTION = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

export default function ArchteriorExperience() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(
    null
  );
  const [galleryDesigner, setGalleryDesigner] = useState<Designer | null>(null);
  const [briefDesigner, setBriefDesigner] = useState<Designer | null>(null);
  const [initialStyleCategory, setInitialStyleCategory] =
    useState<DesignStyleId | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const target = HASH_TO_PAGE[window.location.hash.toLowerCase()];
      if (target) {
        setCurrentPage(target);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDesigner(null);
        setGalleryDesigner(null);
        setBriefDesigner(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (page: PageId) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setBriefDesigner(null);
    setInitialStyleCategory(null);
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = PAGE_TO_HASH[page];
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectStyleCategory = (styleId: DesignStyleId) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setBriefDesigner(null);
    setInitialStyleCategory(styleId);
    setCurrentPage('designer');
    if (typeof window !== 'undefined') {
      const nextHash = PAGE_TO_HASH.designer;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenDesignerBrief = (designer: Designer) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setBriefDesigner(designer);
  };

  const isLightHeader =
    currentPage === 'about' ||
    currentPage === 'designer' ||
    currentPage === 'services' ||
    currentPage === 'contact';

  return (
    <MotionConfig reducedMotion="user">
      <IntroPreloader />
      <div
        className={`min-h-screen w-full overflow-x-clip ${
          isLightHeader ? 'bg-[#FAF8F5]' : 'bg-[#1A1816]'
        }`}
      >
        <Header
          activeSection={currentPage}
          onNavigate={handleNavigate}
          onSelectStyleCategory={handleSelectStyleCategory}
        />

        <main>
          <AnimatePresence mode="wait">
            {currentPage === 'designer' ? (
              <motion.div
                key={`designer-page-${initialStyleCategory ?? 'overview'}`}
                {...PAGE_MOTION}
              >
                <PortfolioPage
                  initialCategory={initialStyleCategory}
                  onNavigate={handleNavigate}
                  onSelectDesigner={(designer) => setSelectedDesigner(designer)}
                  onOpenGallery={(designer) => setGalleryDesigner(designer)}
                />
              </motion.div>
            ) : currentPage === 'services' ? (
              <motion.div key="cara-kerja-page" {...PAGE_MOTION}>
                <ServicesPage onNavigate={handleNavigate} />
              </motion.div>
            ) : currentPage === 'about' ? (
              <motion.div key="tentang-kami-page" {...PAGE_MOTION}>
                <AboutUsPage onNavigate={handleNavigate} />
              </motion.div>
            ) : currentPage === 'contact' ? (
              <motion.div key="pengaduan-saran-page" {...PAGE_MOTION}>
                <ConsultationPage onNavigate={handleNavigate} />
              </motion.div>
            ) : (
              <motion.div key="home-page" {...PAGE_MOTION}>
                <HeroSection
                  onExploreDirectory={() => handleNavigate('designer')}
                />

                <HomeAboutIntroSection
                  onMoreAboutUs={() => handleNavigate('about')}
                />

                <StudioSections
                  onSelectStyleCategory={handleSelectStyleCategory}
                  onViewDirectory={() => handleNavigate('designer')}
                  onViewHowItWorks={() => handleNavigate('services')}
                  onViewAbout={() => handleNavigate('about')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />

        <DesignerDetailModal
          designer={selectedDesigner}
          onClose={() => setSelectedDesigner(null)}
          onRequestConsultation={handleOpenDesignerBrief}
        />

        <PortfolioGalleryModal
          designer={galleryDesigner}
          onClose={() => setGalleryDesigner(null)}
          onOpenProfile={(designer) => {
            setGalleryDesigner(null);
            setSelectedDesigner(designer);
          }}
          onRequestConsultation={handleOpenDesignerBrief}
        />

        <DesignerBriefModal
          designer={briefDesigner}
          onClose={() => setBriefDesigner(null)}
          onBackToProfile={(designer) => {
            setBriefDesigner(null);
            setSelectedDesigner(designer);
          }}
        />
      </div>
    </MotionConfig>
  );
}
