'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Home, LogOut, Menu, Settings, Shield, Users, X } from 'lucide-react';
import supabase from '@/lib/supabase';
import Logo from './Logo';
import { useSesi } from './AdminShell';

const MENU = [
  { label: 'Beranda', href: '/overview', Ikon: Home },
  { label: 'Artikel', href: '/artikel', Ikon: FileText },
  { label: 'Pengguna', href: '/pengguna', Ikon: Users, khususAdmin: true },
  { label: 'Admin', href: '/admin', Ikon: Shield, khususAdmin: true },
  { label: 'Pengaturan', href: '/pengaturan', Ikon: Settings },
];

export default function Sidebar() {
  const { admin, email } = useSesi();
  const pathname = usePathname();
  const dialogRef = useRef(null);
  const [terbuka, setTerbuka] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (terbuka) dialog.showModal();
    else dialog.close();
  }, [terbuka]);

  const isi = (
    <>
      <nav aria-label="Dasbor" className="flex-1">
        <ul className="space-y-1">
          {MENU.filter((m) => admin || !m.khususAdmin).map(({ label, href, Ikon }) => {
            const aktif = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setTerbuka(false)}
                  aria-current={aktif ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 ${aktif ? 'bg-blue-600 font-semibold text-white' : 'font-medium text-slate-700 hover:bg-slate-100'}`}
                >
                  <Ikon size={20} aria-hidden="true" /> {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-slate-200 pt-4">
        <p className="truncate px-3 text-sm text-slate-600" title={email}>{email}</p>
        <button
          type="button"
          onClick={() => supabase.auth.signOut()}
          className="mt-1 flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 font-medium text-slate-700 hover:bg-slate-100"
        >
          <LogOut size={20} aria-hidden="true" /> Keluar
        </button>
      </div>
    </>
  );

  const logo = (
    <Link href="/landingpage" aria-label="SecuralID, ke situs utama" className="flex min-h-[44px] items-center">
      <Logo />
    </Link>
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        {logo}
        <button type="button" onClick={() => setTerbuka(true)} aria-label="Buka menu" className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100">
          <Menu aria-hidden="true" />
        </button>
      </header>

      <dialog
        ref={dialogRef}
        aria-label="Menu dasbor"
        onClose={() => setTerbuka(false)}
        onClick={(e) => e.target === e.currentTarget && setTerbuka(false)}
        className="m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] bg-white p-0 backdrop:bg-slate-900/50"
      >
        <div className="flex h-full flex-col p-4">
          <button type="button" onClick={() => setTerbuka(false)} aria-label="Tutup menu" className="mb-4 flex h-11 w-11 items-center justify-center self-end rounded-lg text-slate-700 hover:bg-slate-100">
            <X aria-hidden="true" />
          </button>
          {isi}
        </div>
      </dialog>

      <aside className="sticky top-0 hidden h-screen w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white p-4 lg:flex">
        <div className="mb-6 px-3">{logo}</div>
        {isi}
      </aside>
    </>
  );
}
