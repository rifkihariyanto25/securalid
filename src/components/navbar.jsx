'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import supabase from '@/lib/supabase';
import Logo from './Logo';

const TAUTAN = [['Artikel', '/artikel'], ['Cek Pesan', '/cek-pesan'], ['Tentang', '/tentang']];

export default function Navbar() {
  const [terbuka, setTerbuka] = useState(false);
  const [masuk, setMasuk] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => setMasuk(Boolean(session)));
    return () => subscription.unsubscribe();
  }, []);

  const tutup = () => setTerbuka(false);
  const isi = (
    <>
      {TAUTAN.map(([label, href]) => (
        <Link key={href} href={href} onClick={tutup} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
      ))}
      <Link href={masuk ? '/dasbor' : '/login'} onClick={tutup}>{masuk ? 'Dasbor' : 'Masuk'}</Link>
      <Link href="/bantuan" onClick={tutup} className="t t3">Butuh Bantuan</Link>
    </>
  );

  return (
    <header className="nav" onKeyDown={(e) => e.key === 'Escape' && tutup()}>
      <a href="#isi" className="lewati">Lewati ke isi</a>
      <div className="w">
        <Link href="/" aria-label="SecuralID, ke Beranda" onClick={tutup}><Logo /></Link>
        <nav aria-label="Utama" className="hidden lg:flex">{isi}</nav>
        <div className="flex items-center gap-1 lg:hidden">
          <Link href="/bantuan" onClick={tutup} className="t t3">Bantuan</Link>
          <button type="button" className="ikon" onClick={() => setTerbuka(!terbuka)} aria-expanded={terbuka} aria-controls="menu-hp" aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}>
            {terbuka ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {terbuka && <nav id="menu-hp" aria-label="Menu HP" className="menu-hp lg:hidden">{isi}</nav>}
    </header>
  );
}
