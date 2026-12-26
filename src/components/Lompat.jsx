'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import Dialog from './Dialog';

export default function Lompat({ menu, sesi, onTutup }) {
  const [kata, setKata] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    let artikel = supabase.from('artikel').select('idartikel, titleartikel').order('created_at', { ascending: false });
    if (!sesi.admin) artikel = artikel.eq('penulisartikel', sesi.email);
    const kueri = [artikel, ...(sesi.admin ? [supabase.from('profiles').select('email, username')] : [])];
    Promise.all(kueri).then(([a, o]) => setData([
      ...(a.data || []).map((x) => ({ label: x.titleartikel, href: `/dasbor/artikel/${x.idartikel}`, jenis: 'Artikel' })),
      ...(o?.data || []).map((x) => ({ label: x.username || x.email, href: `/dasbor/orang?email=${encodeURIComponent(x.email)}`, jenis: 'Orang' })),
    ]));
  }, [sesi]);

  const cari = kata.trim().toLowerCase();
  const hasil = [...menu.map((m) => ({ ...m, jenis: 'Menu' })), ...(cari ? data : [])].filter((x) => x.label.toLowerCase().includes(cari)).slice(0, 12);

  return (
    <Dialog judul="Cari di dasbor" onTutup={onTutup}>
      <div className="f"><input type="search" autoFocus aria-label="Cari artikel, orang, atau menu" placeholder="Ketik judul, nama, atau menu" value={kata} onChange={(e) => setKata(e.target.value)} /></div>
      <ul className="hasil-lompat">
        {hasil.map((x) => <li key={x.jenis + x.href}><Link href={x.href} onClick={onTutup}><span className="min-w-0 flex-1 break-words">{x.label}</span><span className="kecil ml-3 font-normal text-slate-600">{x.jenis}</span></Link></li>)}
      </ul>
      <p role="status" className="kecil mt-3">{hasil.length ? `${hasil.length} hasil` : 'Tidak ada yang cocok.'}</p>
    </Dialog>
  );
}
