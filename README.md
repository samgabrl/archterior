# ARCHTERIOR

Platform pencarian dan rekomendasi desainer interior Indonesia yang mempertemukan klien dengan desainer berdasarkan kebutuhan ruang, karakter gaya, dan anggaran proyek.

## Fitur

- Direktori dan portofolio 18 desainer interior.
- Pencarian serta penyaringan berdasarkan gaya dan anggaran.
- Perbandingan profil desainer dan konsultasi awal.
- Informasi layanan, profil studio, serta pengajuan proyek dan dukungan.

## Teknologi

- Next.js 15 (App Router)
- React 19 dan TypeScript
- Tailwind CSS 4
- Motion, Lenis, dan Lucide React
- Bun dan Vercel

## Struktur proyek

```text
archterior/
├── assets/
│   └── reference/
│       ├── designer-originals/     # Arsip foto asli desainer
│       └── legacy-source-images/  # Salinan aset dari struktur lama
├── public/
│   └── assets/
│       ├── about/                 # Foto tentang Archterior dan tim
│       ├── archive/               # Aset publik yang tidak dirujuk langsung
│       ├── designers/             # Foto profil per desainer
│       ├── icons/                 # Favicon
│       ├── interiors/             # Foto interior umum
│       ├── logos/                 # Logo Archterior
│       ├── maestros/              # Foto maestro
│       ├── portfolios/            # Proyek per desainer
│       ├── services/              # Foto layanan
│       ├── styles/                # Referensi gaya desain
│       └── videos/                # Video intro dan showcase
├── src/
│   ├── app/                       # Routing, layout, halaman utama, font
│   ├── components/
│   │   ├── consultation/          # Jadwal dan ringkasan biaya
│   │   ├── designers/             # Kartu, profil, perbandingan, galeri
│   │   ├── home/                  # Bagian halaman utama
│   │   ├── layout/                # Navigasi, footer, dan preloader
│   │   ├── media/                 # Pemutar video dan before-after
│   │   └── pages/                 # Komponen halaman website
│   ├── config/                    # Konfigurasi aplikasi dan URL lama
│   ├── data/                      # Data desainer
│   ├── hooks/                     # React hooks
│   ├── lib/                       # Fungsi pendukung umum
│   ├── styles/                    # CSS global
│   └── utils/                     # Validasi, harga, dan pengajuan proyek
├── package.json
├── bun.lock
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md
```

File konfigurasi build, dependensi, dan lockfile berada di root repository agar Next.js dan Vercel dapat mendeteksinya tanpa perubahan direktori proyek. Aset di `public/assets/` disajikan melalui URL `/assets/...`. Alias `@/` menunjuk ke `src/`; peta kompatibilitas URL di `src/config/legacy-asset-paths.json` mempertahankan alamat publik sebelum restrukturisasi.

## Menjalankan secara lokal

Instal [Bun](https://bun.sh/) dan gunakan versi Node.js yang didukung oleh Next.js 15.

```bash
git clone https://github.com/samgabrl/archterior.git
cd archterior
bun install --frozen-lockfile
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk memeriksa build produksi:

```bash
bun run build
bun run start
```

## Deployment Vercel

1. Hubungkan repository ke proyek Vercel.
2. Gunakan preset framework Next.js dan root directory repository.
3. Pertahankan environment variables yang sudah dikonfigurasi pada proyek Vercel.
4. Gunakan Preview Deployment pada branch perubahan sebelum menggabungkannya ke branch produksi.

