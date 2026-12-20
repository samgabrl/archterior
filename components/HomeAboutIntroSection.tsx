'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HomeAboutIntroSectionProps {
  onMoreAboutUs: () => void;
}

const LEFT_FLOATING_IMAGE = {
  src: '/assets/aistudio/Gemini_Generated_Image_9e69835f07b23c35_fe74b84c.webp',
  alt: 'Ilustrasi melayang kursi berlengan hijau zaitun, lampu lantai kuningan, meja kayu bundar, buku, dan tanaman kecil',
};

const RIGHT_FLOATING_IMAGE = {
  src: '/assets/aistudio/Gemini_Generated_Image_9e69835f07b23c35__1__a20ba349.webp',
  alt: 'Ilustrasi melayang kursi kulit kognak, bantal terakota, lampu gantung hitam, pouf boucle, dan meja travertine',
};

export default function HomeAboutIntroSection({
  onMoreAboutUs,
}: HomeAboutIntroSectionProps) {
  return (
    <section
      id="about-intro"
      className="relative overflow-x-clip border-b border-[#E5E1DA] bg-[#FAF8F5] px-6 py-20 sm:py-28 lg:py-28 xl:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-[minmax(0,1fr)_520px_minmax(0,1fr)] lg:gap-x-4 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_620px_minmax(0,1fr)] xl:gap-x-8">
        {/* Centered Editorial About Us Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 col-span-2 mx-auto flex max-w-xl flex-col items-center text-center lg:order-2 lg:col-span-1 lg:max-w-[520px] xl:max-w-[620px]"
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

        {/* Left Floating Transparent Interior Element (Gambar 1) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 col-span-1 w-full max-w-[240px] justify-self-center sm:max-w-[280px] lg:order-1 lg:max-w-[350px]"
        >
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{
              duration: 5.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative aspect-[3/4] w-full"
          >
            <Image
              src={LEFT_FLOATING_IMAGE.src}
              alt={LEFT_FLOATING_IMAGE.alt}
              fill
              sizes="(min-width: 1280px) 350px, (min-width: 1024px) 28vw, 45vw"
              referrerPolicy="no-referrer"
              className="object-contain object-center"
            />
          </motion.div>
        </motion.div>

        {/* Right Floating Transparent Interior Element (Gambar 2) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="order-3 col-span-1 w-full max-w-[225px] justify-self-center sm:max-w-[260px] lg:order-3 lg:max-w-[320px]"
        >
          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={{
              duration: 6.2,
              delay: 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative aspect-[3/4] w-full"
          >
            <Image
              src={RIGHT_FLOATING_IMAGE.src}
              alt={RIGHT_FLOATING_IMAGE.alt}
              fill
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 26vw, 45vw"
              referrerPolicy="no-referrer"
              className="object-contain object-center"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
