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
  title: 'ARCHTERIOR — Curated Interior Architect Matchmaking Indonesia',
  description:
    'Platform kurasi independen yang mempertemukan klien dengan 8 prinsipal desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
  openGraph: {
    title: 'ARCHTERIOR — Curated Interior Architect Matchmaking Indonesia',
    description:
      'Platform kurasi independen yang mempertemukan klien dengan 8 prinsipal desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARCHTERIOR — Curated Interior Architect Matchmaking Indonesia',
    description:
      'Platform kurasi independen yang mempertemukan klien dengan 8 prinsipal desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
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
        className="bg-[#4A3A34] font-sans text-[#4A3A34] antialiased selection:bg-[#A8836C] selection:text-[#F9F2E4]"
      >
        {children}
      </body>
    </html>
  );
}
