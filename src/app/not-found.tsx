import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#4A3A34] px-6 text-center text-[#F9F2E4]">
      <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
        ARCHTERIOR INDONESIA
      </p>
      <h1 className="mt-4 font-serif text-[42px] leading-[1.12] sm:text-[52px]">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-4 max-w-md font-sans text-[15px] font-light leading-relaxed text-[#EBD7BE]">
        Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-[#A8836C] px-7 py-3 font-sans text-[14px] font-medium text-[#F9F2E4] transition-colors duration-200 hover:bg-[#77574A]"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
