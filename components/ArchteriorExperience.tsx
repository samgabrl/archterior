'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header, { type PageId } from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StudioSections from '@/components/StudioSections';
import PortfolioPage from '@/components/PortfolioPage';
import ServicesPage from '@/components/ServicesPage';
import AboutUsPage from '@/components/AboutUsPage';
import ConsultationPage from '@/components/ConsultationPage';
import DesignerDetailModal from '@/components/DesignerDetailModal';
import PortfolioGalleryModal from '@/components/PortfolioGalleryModal';
import Footer from '@/components/Footer';
import type { Designer } from '@/src/data/designers';

export default function ArchteriorExperience() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(
    null
  );
  const [galleryDesigner, setGalleryDesigner] = useState<Designer | null>(null);
  const [preselectedDesignerId, setPreselectedDesignerId] = useState<
    string | null
  >(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDesigner(null);
        setGalleryDesigner(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (page: PageId) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestDesignerConsultation = (designer: Designer) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setPreselectedDesignerId(designer.id);
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLightHeader = currentPage === 'about' || currentPage === 'contact';

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip ${
        isLightHeader ? 'bg-[#F9F2E4]' : 'bg-[#4A3A34]'
      }`}
    >
      <Header
        activeSection={currentPage}
        theme={isLightHeader ? 'light' : 'dark'}
        onNavigate={handleNavigate}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'portfolio' ? (
            <PortfolioPage
              key="direktori-page"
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
                onExploreDirectory={() => handleNavigate('portfolio')}
                onStartMatchmaking={() => handleNavigate('contact')}
              />

              <StudioSections
                onSelectDesigner={(designer) => setSelectedDesigner(designer)}
                onViewDirectory={() => handleNavigate('portfolio')}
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
        onRequestConsultation={handleRequestDesignerConsultation}
      />

      <PortfolioGalleryModal
        designer={galleryDesigner}
        onClose={() => setGalleryDesigner(null)}
        onOpenProfile={(designer) => {
          setGalleryDesigner(null);
          setSelectedDesigner(designer);
        }}
        onRequestConsultation={handleRequestDesignerConsultation}
      />
    </div>
  );
}
