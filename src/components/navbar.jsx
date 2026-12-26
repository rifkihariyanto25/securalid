'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import supabase from '@/lib/supabase';
import Logo from './Logo';

const TAUTAN = [
  { label: 'Beranda', href: '/landingpage' },
  { label: 'Artikel', href: '/artikelpage' },
  { label: 'Tentang Kami', href: '/landingpage#tim' },
];

export default function Navbar() {
  const [terbuka, setTerbuka] = useState(false);
  const [masuk, setMasuk] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setMasuk(Boolean(session));
    });
    return () => subscription.unsubscribe();
  }, []);

  const keluar = async () => {
    await supabase.auth.signOut();
    setTerbuka(false);
    router.push('/landingpage');
  };

  const daftarTautan = (kelas) =>
    TAUTAN.map(({ label, href }) => (
      <Link
        key={label}
        href={href}
        onClick={() => setTerbuka(false)}
        aria-current={pathname === href ? 'page' : undefined}
        className={`${kelas} rounded-lg px-3 font-medium hover:bg-blue-50 hover:text-blue-700 ${pathname === href ? 'text-blue-700' : 'text-slate-700'}`}
      >
        {label}
      </Link>
    ));

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200 bg-white"
      onKeyDown={(e) => e.key === 'Escape' && setTerbuka(false)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/landingpage" aria-label="SecuralID, ke Beranda" className="flex min-h-[44px] items-center">
          <Logo />
        </Link>

        <nav aria-label="Utama" className="hidden items-center gap-2 md:flex">
          {daftarTautan('inline-flex min-h-[44px] items-center')}
          <Link href={masuk ? '/artikel' : '/login'} className="tombol-utama ml-3">{masuk ? 'Dasbor' : 'Masuk'}</Link>
          {masuk && <button type="button" onClick={keluar} className="tombol-garis">Keluar</button>}
        </nav>

        <button
          type="button"
          onClick={() => setTerbuka(!terbuka)}
          aria-expanded={terbuka}
          aria-controls="menu-hp"
          aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {terbuka ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {terbuka && (
        <nav id="menu-hp" aria-label="Utama" className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-lg md:hidden">
          {daftarTautan('flex min-h-[48px] items-center')}
          <Link href={masuk ? '/artikel' : '/login'} className="tombol-utama mt-2">{masuk ? 'Dasbor' : 'Masuk'}</Link>
          {masuk && <button type="button" onClick={keluar} className="tombol-garis">Keluar</button>}
        </nav>
      )}
    </header>
  );
}
