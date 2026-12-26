'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { tanggal, TOPIK } from '@/lib/artikel';
import GambarArtikel from './GambarArtikel';

const AWAL = 12;

export function BarisArtikel({ a }) {
  return (
    <article className={`baris ${a.gambar ? '' : 'tanpa'}`}>
      <div>
        {a.topik && <span className="topik">{a.topik}</span>}
        <h2 className="mb-2 mt-1 !text-xl lg:!text-[23px]"><Link href={a.href}>{a.judul}</Link></h2>
        <p>{a.cuplikan}</p>
        <p className="kecil mt-2.5"><time dateTime={a.waktu}>{tanggal(a.waktu)}</time></p>
      </div>
      <GambarArtikel src={a.gambar} />
    </article>
  );
}

export default function DaftarArtikel({ artikel, topik }) {
  const [cari, setCari] = useState('');
  const [batas, setBatas] = useState(AWAL);
  const kata = cari.trim().toLowerCase();
  const hasil = artikel.filter((a) => `${a.judul} ${a.cuplikan} ${a.topik || ''}`.toLowerCase().includes(kata));

  return (
    <>
      <div className="mb-8 mt-7 flex flex-col gap-[18px]">
        <div className="cari w-full max-w-[560px]">
          <Search aria-hidden="true" />
          <input type="search" aria-label="Cari artikel" placeholder="Cari, misalnya: pinjol" value={cari} onChange={(e) => { setCari(e.target.value); setBatas(AWAL); }} />
        </div>
        <nav aria-label="Topik" className="keping">
          <Link href="/artikel" className={topik ? '' : 'aktif'} aria-current={topik ? undefined : 'page'}>Semua</Link>
          {TOPIK.map((t) => <Link key={t.slug} href={`/topik/${t.slug}`} className={t.nama === topik ? 'aktif' : ''} aria-current={t.nama === topik ? 'page' : undefined}>{t.nama}</Link>)}
        </nav>
      </div>
      <p role="status" className="kecil mb-3">{kata ? `${hasil.length} artikel cocok` : `${artikel.length} artikel`}</p>
      {hasil.length ? (
        // Semua tautan tetap ada di halaman supaya mesin pencari menemukannya. Kelebihannya hanya disembunyikan.
        <div className="max-w-[900px]">{hasil.map((a, i) => <div key={a.href} hidden={i >= batas}><BarisArtikel a={a} /></div>)}</div>
      ) : (
        <div className="kosong">
          <p className="font-bold text-slate-900">{artikel.length ? 'Tidak ada artikel yang cocok' : 'Belum ada artikel di sini'}</p>
          <p className="mt-1">{artikel.length ? 'Coba kata lain yang lebih pendek.' : 'Artikel tampil di sini setelah disetujui admin.'}</p>
        </div>
      )}
      {hasil.length > batas && <button type="button" className="t t2 mt-6" onClick={() => setBatas(batas + AWAL)}>Tampilkan Lebih Banyak</button>}
    </>
  );
}
