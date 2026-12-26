'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { CircleUserRound, Columns3, Inbox, Loader2, PencilLine, Search, Users } from 'lucide-react';
import supabase, { ambilPeran } from '@/lib/supabase';
import Logo from './Logo';
import Lompat from './Lompat';

const SesiContext = createContext(null);
export const useSesi = () => useContext(SesiContext);

const MENU = [
  { label: 'Meja', href: '/dasbor', Ikon: Inbox },
  { label: 'Artikel', href: '/dasbor/artikel', Ikon: Columns3 },
  { label: 'Orang', href: '/dasbor/orang', Ikon: Users, khususAdmin: true, juga: '/dasbor/admin' },
  { label: 'Akun', href: '/dasbor/akun', Ikon: CircleUserRound },
];

export default function AdminShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sesi, setSesi] = useState(null);
  const [mencari, setMencari] = useState(false);

  useEffect(() => {
    let aktif = true;
    const periksa = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace('/login');
        return;
      }
      const peran = await ambilPeran();
      if (aktif) setSesi({ id: session.user.id, email: session.user.email, admin: peran !== 'penulis', superAdmin: peran === 'super' });
    };
    periksa();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') router.replace('/login');
    });
    return () => {
      aktif = false;
      subscription.unsubscribe();
    };
  }, [router]);

  if (!sesi) {
    return <main className="muat min-h-screen" role="status"><Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> Memeriksa sesi...</main>;
  }

  const menu = MENU.filter((m) => sesi.admin || !m.khususAdmin);
  const kini = (m) => (pathname === m.href || (m.href !== '/dasbor' && pathname.startsWith(`${m.href}/`)) || pathname === m.juga ? 'page' : undefined);
  const tautan = (m, denganIkon) => (
    <Link key={m.href} href={m.href} aria-current={kini(m)} className={kini(m) && 'kini'}>{denganIkon && <m.Ikon aria-hidden="true" />}{m.label}</Link>
  );
  const tengah = Math.ceil(menu.length / 2);

  return (
    <SesiContext.Provider value={sesi}>
      <div className="dsr min-h-screen">
        <header className="pita">
          <div>
            <Link href="/" aria-label="SecuralID, ke situs utama"><Logo terang /></Link>
            <nav aria-label="Dasbor" className="!hidden lg:!flex">{menu.map((m) => tautan(m))}</nav>
            <button type="button" className="lompat !hidden lg:!flex" onClick={() => setMencari(true)}><Search size={18} className="flex-none" aria-hidden="true" /> Cari artikel, orang, atau menu</button>
            <Link href="/dasbor/tulis" className="t t1 !hidden lg:!inline-flex"><PencilLine aria-hidden="true" /> Tulis</Link>
            <button type="button" className="ikon hover:!bg-slate-700 lg:!hidden" onClick={() => setMencari(true)} aria-label="Cari"><Search size={22} aria-hidden="true" /></button>
          </div>
        </header>
        <main className="ruang mx-auto w-full max-w-[1360px]">{children}</main>
        <nav aria-label="Dasbor" className={`bawah2 lg:!hidden ${sesi.admin ? '' : 'tiga'}`}>
          {menu.slice(0, tengah).map((m) => tautan(m, true))}
          <Link href="/dasbor/tulis" className="tls" aria-label="Tulis artikel"><PencilLine aria-hidden="true" /></Link>
          {menu.slice(tengah).map((m) => tautan(m, true))}
        </nav>
      </div>
      {mencari && <Lompat menu={menu} sesi={sesi} onTutup={() => setMencari(false)} />}
    </SesiContext.Provider>
  );
}
