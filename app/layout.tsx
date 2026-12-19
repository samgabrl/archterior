import type { Metadata } from 'next';
import { DM_Serif_Text, Jost } from 'next/font/google';
import './globals.css';

const dmSerifText = DM_Serif_Text({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ARCHTERIOR - Interior Designer Selection & Recommendation Indonesia',
  description:
    'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 9 interior desainer terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
  openGraph: {
    title: 'ARCHTERIOR - Interior Designer Selection & Recommendation Indonesia',
    description:
      'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 9 interior desainer terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARCHTERIOR - Interior Designer Selection & Recommendation Indonesia',
    description:
      'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 9 interior desainer terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${dmSerifText.variable} ${jost.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#FAF8F5] font-sans text-[#1A1816] antialiased selection:bg-[#1A1816] selection:text-[#FFFFFF]"
      >
        {children}
      </body>
    </html>
  );
}
