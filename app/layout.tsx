import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const dmSerifText = localFont({
  src: [
    {
      path: './fonts/dm-serif-text-normal-latin.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/dm-serif-text-italic-latin.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-dm-serif',
  display: 'swap',
});

const jost = localFont({
  src: './fonts/jost-variable-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ARCHTERIOR - Pemilihan & Rekomendasi Desainer Interior Indonesia',
  description:
    'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 18 desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
  icons: {
    icon: '/assets/aistudio/archterior-favicon-dark_65ca353e.png',
    shortcut: '/assets/aistudio/archterior-favicon-dark_65ca353e.png',
    apple: '/assets/aistudio/archterior-favicon-dark_65ca353e.png',
  },
  openGraph: {
    title: 'ARCHTERIOR - Pemilihan & Rekomendasi Desainer Interior Indonesia',
    description:
      'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 18 desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARCHTERIOR - Pemilihan & Rekomendasi Desainer Interior Indonesia',
    description:
      'Platform pencarian dan rekomendasi desainer interior yang mempertemukan klien dengan 18 desainer interior terbaik di Indonesia berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.',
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
