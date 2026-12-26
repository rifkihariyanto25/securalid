import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Logo terang className="text-2xl" />
            <p className="mt-3 max-w-sm leading-relaxed">
              Mengedukasi masyarakat agar lebih aman beraktivitas di dunia digital.
            </p>
          </div>
          <nav aria-label="Kaki halaman" className="flex flex-col md:items-end">
            <Link href="/landingpage" className="inline-flex min-h-[44px] items-center hover:text-white">Beranda</Link>
            <Link href="/artikelpage" className="inline-flex min-h-[44px] items-center hover:text-white">Artikel</Link>
            <Link href="/landingpage#tim" className="inline-flex min-h-[44px] items-center hover:text-white">Tentang Kami</Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-slate-700 pt-6 text-sm">
          © {new Date().getFullYear()} SecuralID. Inisiatif dari program magang Kominfo.
        </p>
      </div>
    </footer>
  );
}
