'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { useSesi } from '@/components/AdminShell';
import { Galat, Memuat } from '@/components/Kabar';
import TabOrang from '@/components/TabOrang';
import Tumpukan from '@/components/Tumpukan';
import supabase from '@/lib/supabase';
import { STATUS, tanggal } from '@/lib/artikel';

const sama = (a, b) => (a || '').toLowerCase() === (b || '').toLowerCase();

function Orang() {
  const { admin } = useSesi();
  const diminta = useSearchParams().get('email');
  const [orang, setOrang] = useState(null);
  const [error, setError] = useState(null);
  const [cari, setCari] = useState('');
  const [pilih, setPilih] = useState(null);

  useEffect(() => { setPilih(diminta); }, [diminta]);
  useEffect(() => {
    if (!admin) return;
    Promise.all([
      supabase.from('profiles').select('email, username, last_login').order('username'),
      supabase.from('artikel').select('idartikel, titleartikel, artikel_status, penulisartikel').order('created_at', { ascending: false }),
    ]).then(([p, a]) => {
      if (p.error || a.error) return setError('Data penulis gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
      setOrang(p.data.map((o) => ({ ...o, karya: a.data.filter((x) => sama(x.penulisartikel, o.email)) })));
    });
  }, [admin]);

  if (!admin) return <Galat teks="Halaman ini hanya untuk admin." />;
  if (error) return <Galat teks={error} />;
  if (!orang) return <Memuat teks="Memuat penulis..." />;

  const kata = cari.trim().toLowerCase();
  const tampil = orang.filter((o) => `${o.username} ${o.email}`.toLowerCase().includes(kata));
  const o = orang.find((x) => sama(x.email, pilih)) || orang[0];

  return (
    <>
      <div className="jd3">
        <h1>Orang</h1>
        <TabOrang kini="Penulis" />
        <div className="cari"><Search aria-hidden="true" /><input type="search" aria-label="Cari nama atau email" placeholder="Cari nama atau email" value={cari} onChange={(e) => setCari(e.target.value)} /></div>
      </div>
      {!orang.length ? <p className="kosong">Belum ada penulis terdaftar.</p> : (
        <div className="dua">
          <div className="orang">
            {tampil.map((x) => (
              <button key={x.email} type="button" className={x === o ? 'pilih' : ''} aria-pressed={x === o} onClick={() => setPilih(x.email)}>
                <Tumpukan jumlah={x.karya.length} kecil />
                <span className="nm"><strong>{x.username || 'Tanpa nama'}</strong><small className="break-words">{x.email}</small></span>
                <span className="jm">{x.karya.length} artikel</span>
              </button>
            ))}
            {!tampil.length && <p className="kosong">Tidak ada yang cocok.</p>}
          </div>
          <section className="rinci lg:sticky lg:top-5" aria-live="polite">
            <h2>{o.username || 'Tanpa nama'}</h2>
            <p className="break-words">{o.email}<br />{o.last_login ? `Terakhir masuk ${tanggal(o.last_login)}` : 'Belum pernah masuk'}</p>
            {o.karya.length ? (
              <ul>
                {o.karya.slice(0, 10).map((k) => <li key={k.idartikel}><Link href={`/dasbor/artikel/${k.idartikel}`} className="min-w-0 break-words">{k.titleartikel}</Link><span className={`st ${STATUS[k.artikel_status].kelas}`}>{STATUS[k.artikel_status].teks}</span></li>)}
              </ul>
            ) : <p className="mt-5">Belum pernah mengirim artikel.</p>}
            {o.karya.length > 10 && <p className="kecil mt-3">Menampilkan 10 artikel terbaru dari {o.karya.length}.</p>}
          </section>
        </div>
      )}
    </>
  );
}

export default function OrangPage() {
  return <Suspense><Orang /></Suspense>;
}
