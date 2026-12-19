'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HomeAboutIntroSectionProps {
  onMoreAboutUs: () => void;
}

interface FloatingPhoto {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
  blurClass: string;
  delay: number;
}

const FLOATING_EDITORIAL_PHOTOS: FloatingPhoto[] = [
  {
    id: 'about-float-left-top',
    src: '/images/designers/eko-2.jpg',
    alt: 'Sudut ruang keluarga tropis kontemporer dengan pencahayaan hangat',
    positionClass:
      'left-[2%] top-10 h-[156px] w-[122px] xl:left-[5%] xl:top-12 xl:h-[192px] xl:w-[152px]',
    blurClass: 'blur-[2px] opacity-80',
    delay: 0.05,
  },
  {
    id: 'about-float-left-bottom',
    src: '/images/designers/agatha-3.jpg',
    alt: 'Area ruang makan dan pantry modern dengan komposisi kayu alami',
    positionClass:
      'bottom-14 left-[5%] h-[176px] w-[140px] xl:bottom-16 xl:left-[10%] xl:h-[214px] xl:w-[170px]',
    blurClass: 'shadow-[0_18px_40px_rgba(35,31,29,0.09)]',
    delay: 0.14,
  },
  {
    id: 'about-float-right-top',
    src: '/images/designers/shirley-3.jpg',
    alt: 'Ruang makan modern klasik berdetail elegan dengan palet krem hangat',
    positionClass:
      'right-[4%] top-8 h-[180px] w-[144px] xl:right-[9%] xl:top-10 xl:h-[218px] xl:w-[174px]',
    blurClass: 'shadow-[0_18px_40px_rgba(35,31,29,0.09)]',
    delay: 0.1,
  },
  {
    id: 'about-float-right-mid',
    src: '/images/designers/denny-3.jpg',
    alt: 'Interior dapur dan ruang makan tropis modern minimalis',
    positionClass:
      'right-[1.5%] top-[47%] h-[126px] w-[104px] xl:right-[3%] xl:top-[46%] xl:h-[154px] xl:w-[126px]',
    blurClass: 'blur-[2px] opacity-75',
    delay: 0.18,
  },
  {
    id: 'about-float-right-bottom',
    src: '/images/designers/vivian-2.webp',
    alt: 'Ruang makan residensial berkelas dengan sentuhan batu marmer hangat',
    positionClass:
      'bottom-10 right-[6%] h-[148px] w-[124px] xl:bottom-12 xl:right-[12%] xl:h-[184px] xl:w-[152px]',
    blurClass: 'shadow-[0_16px_36px_rgba(35,31,29,0.08)]',
    delay: 0.22,
  },
];

const MOBILE_COLLAGE_PHOTOS = [
  {
    id: 'mobile-1',
    src: '/images/designers/agatha-3.jpg',
    alt: 'Area ruang makan modern dengan komposisi kayu alami',
    offsetClass: 'translate-y-2',
  },
  {
    id: 'mobile-2',
    src: '/images/designers/shirley-3.jpg',
    alt: 'Ruang makan modern klasik dengan palet krem hangat',
    offsetClass: '-translate-y-2',
  },
  {
    id: 'mobile-3',
    src: '/images/designers/vivian-2.webp',
    alt: 'Ruang makan residensial berkelas dengan sentuhan batu alam',
    offsetClass: 'translate-y-3',
  },
];

export default function HomeAboutIntroSection({
  onMoreAboutUs,
}: HomeAboutIntroSectionProps) {
  return (
    <section
      id="about-intro"
      className="relative overflow-hidden border-b border-[#E5E1DA] bg-[#FAF8F5] px-6 py-24 sm:py-32 lg:py-44"
    >
      <div className="relative mx-auto max-w-[1400px]">
        {/* Desktop Floating Editorial Collage Photos (Left & Right Margins) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          {FLOATING_EDITORIAL_PHOTOS.map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: photo.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`absolute overflow-hidden rounded-xl bg-[#F2EFEA] ${photo.positionClass} ${photo.blurClass}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="180px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>
          ))}
        </div>

        {/* Centered Editorial About Us Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center lg:max-w-[560px] xl:max-w-2xl"
        >
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#85807A]">
            <span aria-hidden="true" className="mr-1.5">
              •
            </span>
            ABOUT US
          </p>

          <h2 className="mt-4 font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[48px]">
            <span className="block">Membantu Mewujudkan Ruang Anda</span>
            <span className="block italic">dengan Desainer Pilihan</span>
          </h2>

          <p className="mt-6 max-w-2xl font-sans text-[15px] font-normal leading-[1.8] text-[#635F5A] sm:text-[16px]">
            Archterior merupakan platform layanan yang memudahkan Anda mencari
            dan memilih jasa desainer interior. Kami membantu menghubungkan Anda
            dengan desainer yang tepat, sehingga proses mewujudkan ruang yang
            nyaman menjadi lebih terarah, sesuai dengan preferensi gaya desain,
            dan tetap sesuai dengan anggaran Anda.
          </p>

          <button
            type="button"
            onClick={onMoreAboutUs}
            className="group mt-9 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-b border-[#1A1816]/45 pb-1 font-sans text-[14.5px] font-medium tracking-[0.02em] text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:text-[#635F5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F5]"
          >
            <span>Selengkapnya Tentang Kami</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Mobile / Tablet Editorial Strip Below Copy (Never Overlaps Text) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 grid max-w-md grid-cols-3 gap-3 sm:gap-4 lg:hidden"
        >
          {MOBILE_COLLAGE_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F2EFEA] shadow-[0_10px_24px_rgba(26,24,22,0.08)] ${photo.offsetClass}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 30vw, 150px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
