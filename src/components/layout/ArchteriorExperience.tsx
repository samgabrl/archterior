'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import Header, { type PageId } from '@/components/layout/Header';
import HeroSection from '@/components/home/HeroSection';
import HomeAboutIntroSection from '@/components/home/HomeAboutIntroSection';
import ArchteriorVideoPlayer from '@/components/media/ArchteriorVideoPlayer';
import StudioSections from '@/components/home/StudioSections';
import PortfolioPage, {
  COMPARE_LIMIT_MESSAGE,
  MAX_COMPARE_DESIGNERS,
  getCompareServerSnapshot,
  getCompareStorageSnapshot,
  parseCompareIds,
  subscribeCompareStorage,
  writeCompareStorage,
  type DesignStyleId,
} from '@/components/pages/PortfolioPage';
import ServicesPage from '@/components/pages/ServicesPage';
import AboutUsPage from '@/components/pages/AboutUsPage';
import ConsultationPage from '@/components/pages/ConsultationPage';
import ContactCsPage from '@/components/pages/ContactCsPage';
import DesignerDetailModal from '@/components/designers/DesignerDetailModal';
import DesignerBriefModal from '@/components/designers/DesignerBriefModal';
import PortfolioGalleryModal from '@/components/designers/PortfolioGalleryModal';
import IntroPreloader from '@/components/layout/IntroPreloader';
import SmoothScrollProvider, {
  SCROLL_RESET_EVENT,
} from '@/components/layout/SmoothScrollProvider';
import Footer from '@/components/layout/Footer';
import type { Designer } from '@/data/designers';

const HASH_TO_PAGE: Record<string, PageId> = {
  '#home': 'home',
  '#about': 'about',
  '#tentang-kami': 'about',
  '#designer': 'designer',
  '#direktori': 'designer',
  '#gaya-desain': 'designer',
  '#service': 'services',
  '#cara-kerja': 'services',
  '#contact': 'kontak',
  '#konsultasi': 'kontak',
  '#konsultasi-gratis': 'kontak',
  '#pengaduan': 'contact',
  '#pengaduan-saran': 'contact',
  '#customer-care': 'contact',
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#home',
  about: '#about',
  designer: '#designer',
  services: '#service',
  kontak: '#contact',
  contact: '#pengaduan',
};

const PAGE_MOTION = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
  },
};

export default function ArchteriorExperience() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [navProgressKey, setNavProgressKey] = useState(0);
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(
    null
  );
  const [galleryDesigner, setGalleryDesigner] = useState<Designer | null>(null);
  const [briefDesigner, setBriefDesigner] = useState<Designer | null>(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [initialStyleCategory, setInitialStyleCategory] =
    useState<DesignStyleId | null>(null);

  const compareRawSnapshot = useSyncExternalStore(
    subscribeCompareStorage,
    getCompareStorageSnapshot,
    getCompareServerSnapshot
  );

  const compareIds = useMemo(
    () => parseCompareIds(compareRawSnapshot),
    [compareRawSnapshot]
  );

  const handleAddToCompareFromProfile = (designer: Designer): boolean => {
    if (compareIds.includes(designer.id)) {
      return true;
    }
    if (compareIds.length >= MAX_COMPARE_DESIGNERS) {
      return false;
    }
    writeCompareStorage([...compareIds, designer.id]);
    return true;
  };

  const handleOpenCompareFromProfile = () => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setBriefDesigner(null);
    if (currentPage !== 'designer') {
      setNavProgressKey((prev) => prev + 1);
      setCurrentPage('designer');
      if (typeof window !== 'undefined') {
        const nextHash = PAGE_TO_HASH.designer;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
      }
    }
    setIsCompareModalOpen(true);
  };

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
    setIsCompareModalOpen(false);
    if (page === currentPage && initialStyleCategory === null) {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    setInitialStyleCategory(null);
    if (page !== currentPage) {
      setNavProgressKey((prev) => prev + 1);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = PAGE_TO_HASH[page];
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  };

  const handleSelectStyleCategory = (styleId: DesignStyleId) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setBriefDesigner(null);
    setIsCompareModalOpen(false);
    if (currentPage !== 'designer') {
      setNavProgressKey((prev) => prev + 1);
    }
    setInitialStyleCategory(styleId);
    setCurrentPage('designer');
    if (typeof window !== 'undefined') {
      const nextHash = PAGE_TO_HASH.designer;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  };

  const handleOpenDesignerBrief = (designer: Designer) => {
    setSelectedDesigner(null);
    setGalleryDesigner(null);
    setIsCompareModalOpen(false);
    setBriefDesigner(designer);
  };

  const isLightHeader =
    currentPage === 'about' ||
    currentPage === 'designer' ||
    currentPage === 'services' ||
    currentPage === 'kontak' ||
    currentPage === 'contact';

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider
        isLocked={Boolean(selectedDesigner || galleryDesigner || briefDesigner)}
      />
      <IntroPreloader />
      {navProgressKey > 0 && (
        <motion.div
          key={navProgressKey}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            opacity: { duration: 0.45, times: [0, 0.72, 1], ease: 'easeOut' },
          }}
          className="pointer-events-none fixed left-0 top-0 z-[90] h-[2px] w-full origin-left bg-[#1A1816]/80"
        />
      )}
      <div
        className={`min-h-screen w-full overflow-x-clip transition-colors duration-500 ease-out ${
          isLightHeader ? 'bg-[#FAF8F5]' : 'bg-[#1A1816]'
        }`}
      >
        <Header
          activeSection={currentPage}
          onNavigate={handleNavigate}
          onSelectStyleCategory={handleSelectStyleCategory}
        />

        <main>
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              if (typeof window !== 'undefined') {
                window.scrollTo({
                  top: 0,
                  left: 0,
                  behavior: 'instant' as ScrollBehavior,
                });
                window.dispatchEvent(new Event(SCROLL_RESET_EVENT));
              }
            }}
          >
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
                  isCompareModalOpen={isCompareModalOpen}
                  onCompareModalOpenChange={setIsCompareModalOpen}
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
            ) : currentPage === 'kontak' ? (
              <motion.div key="kontak-cs-page" {...PAGE_MOTION}>
                <ContactCsPage />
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

                <ArchteriorVideoPlayer
                  id="intro-video"
                  src="/assets/videos/archterior-intro.mp4"
                  title="Mengenal Archterior"
                  subtitle="Lihat bagaimana Archterior membantu Anda menemukan desainer interior yang sesuai gaya dan anggaran."
                  sectionClassName="border-b border-[#E5E1DA] bg-[#FAF8F5] py-14 md:py-20 px-4 sm:px-6"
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
          compareIds={compareIds}
          onAddToCompare={handleAddToCompareFromProfile}
          onOpenCompare={handleOpenCompareFromProfile}
          compareLimitMessage={COMPARE_LIMIT_MESSAGE}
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
