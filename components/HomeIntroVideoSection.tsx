'use client';

import ShowcaseVideoSection from '@/components/ShowcaseVideoSection';

export default function HomeIntroVideoSection() {
  return (
    <ShowcaseVideoSection
      id="intro-video"
      heading="Mengenal Archterior"
      description="Lihat bagaimana Archterior membantu Anda menemukan desainer interior yang sesuai gaya dan anggaran."
      videoSrc="/videos/archterior-intro.mp4"
      videoAriaLabel="Video perkenalan Archterior"
    />
  );
}
