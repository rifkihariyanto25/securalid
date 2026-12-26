'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import { STATUS_TERBIT } from '@/lib/artikel';
import { useSesi } from '@/components/AdminShell';
import { JudulHalaman } from '@/components/Kabar';

const hitung = (tabel) => supabase.from(tabel).select('*', { count: 'exact', head: true });

export default function OverviewPage() {
  const { admin, email } = useSesi();
  const [angka, setAngka] = useState({});

  useEffect(() => {
    const artikel = () => (admin ? hitung('artikel') : hitung('artikel').eq('penulisartikel', email));
    const kueri = {
      total: artikel(),
      menunggu: artikel().in('artikel_status', ['pending', 'reviewed']),
      terbit: artikel().in('artikel_status', STATUS_TERBIT),
      ...(admin && { pengguna: hitung('profiles') }),
    };
    Object.entries(kueri).forEach(([kunci, q]) =>
      q.then(({ count, error }) => setAngka((a) => ({ ...a, [kunci]: error ? 'Gagal dimuat' : count })))
    );
  }, [admin, email]);

  const kartu = [
    { kunci: 'menunggu', label: 'Menunggu tinjauan' },
    { kunci: 'terbit', label: 'Artikel terbit' },
    { kunci: 'total', label: admin ? 'Semua artikel' : 'Artikel Anda' },
    ...(admin ? [{ kunci: 'pengguna', label: 'Pengguna terdaftar' }] : []),
  ];

  return (
    <>
      <JudulHalaman judul="Beranda" keterangan={admin ? 'Ringkasan artikel dan pengguna SecuralID.' : 'Ringkasan artikel yang Anda tulis.'}>
        <Link href="/artikel" className="tombol-utama">{admin ? 'Tinjau Artikel' : 'Lihat Artikel Anda'}</Link>
      </JudulHalaman>
      <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-white lg:flex">
        {kartu.map(({ kunci, label }) => (
          <div key={kunci} className="flex-1 border-slate-200 p-5 odd:border-r [&:nth-child(n+3)]:border-t lg:border-r lg:p-6 lg:last:border-r-0 lg:[&:nth-child(n+3)]:border-t-0">
            <dt className="text-sm">{label}</dt>
            <dd className={`mt-1 font-bold text-slate-900 ${typeof angka[kunci] === 'string' ? 'text-base' : 'text-3xl'}`}>{angka[kunci] ?? '...'}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
