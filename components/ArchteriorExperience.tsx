'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header, { type PageId } from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HomeAboutIntroSection from '@/components/HomeAboutIntroSection';
import StudioSections from '@/components/StudioSections';
import PortfolioPage from '@/components/PortfolioPage';
import ServicesPage from '@/components/ServicesPage';
import AboutUsPage from '@/components/AboutUsPage';
import ConsultationPage from '@/components/ConsultationPage';
import DesignerDetailModal from '@/components/DesignerDetailModal';
import DesignerBriefModal from '@/components/DesignerBriefModal';
import PortfolioGalleryModal from '@/components/PortfolioGalleryModal';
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
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#home',
  about: '#about',
  designer: '#designer',
  services: '#service',
  contact: '#contact',
};

export default function ArchteriorExperience() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(
    null
  );
  const [galleryDesigner, setGalleryDesigner] = useState<Designer | null>(null);
  const [briefDesigner, setBriefDesigner] = useState<Designer | null>(null);
  const [preselectedDesignerId, setPreselectedDesignerId] = useState<
    string | null
  >(null);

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
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = PAGE_TO_HASH[page];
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
    currentPage === 'home' ||
    currentPage === 'about' ||
    currentPage === 'contact';

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip ${
        isLightHeader ? 'bg-[#FAF8F5]' : 'bg-[#1A1816]'
      }`}
    >
      <Header
        activeSection={currentPage}
        theme={isLightHeader ? 'light' : 'dark'}
        onNavigate={handleNavigate}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'designer' ? (
            <PortfolioPage
              key="designer-page"
              onNavigate={handleNavigate}
              onSelectDesigner={(designer) => setSelectedDesigner(designer)}
              onOpenGallery={(designer) => setGalleryDesigner(designer)}
            />
          ) : currentPage === 'services' ? (
            <ServicesPage key="cara-kerja-page" onNavigate={handleNavigate} />
          ) : currentPage === 'about' ? (
            <AboutUsPage key="tentang-kami-page" onNavigate={handleNavigate} />
          ) : currentPage === 'contact' ? (
            <ConsultationPage
              key={`konsultasi-brief-${preselectedDesignerId ?? 'default'}`}
              preselectedDesignerId={preselectedDesignerId}
              onClearPreselectedDesigner={() => setPreselectedDesignerId(null)}
              onNavigate={handleNavigate}
            />
          ) : (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroSection
                onExploreDirectory={() => handleNavigate('designer')}
              />

              <HomeAboutIntroSection
                onMoreAboutUs={() => handleNavigate('about')}
              />

              <StudioSections
                onSelectDesigner={(designer) => setSelectedDesigner(designer)}
                onViewDirectory={() => handleNavigate('designer')}
                onViewHowItWorks={() => handleNavigate('services')}
                onViewAbout={() => handleNavigate('about')}
                onStartConsultation={() => handleNavigate('contact')}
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
  );
}
