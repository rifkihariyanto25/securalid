'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { useSesi } from '@/components/AdminShell';
import { Galat, Memuat } from '@/components/Kabar';
import Kembalikan from '@/components/Kembalikan';
import supabase from '@/lib/supabase';
import { lamaMenunggu, tanggal } from '@/lib/artikel';
import { ubahArtikel } from '@/lib/ubahArtikel';
import useDaftar from '@/lib/useDaftar';

const LAJUR = [
  { id: 'pending', nama: 'Menunggu', kelas: '' },
  { id: 'reviewed', nama: 'Sedang diperiksa', kelas: 'l-periksa' },
  { id: 'rejected', nama: 'Dikembalikan', kelas: 'l-balik' },
  { id: 'published', nama: 'Terbit', kelas: 'l-terbit' },
];
// Status lama "approved" juga tampil di situs, jadi masuk lajur Terbit.
const lajurDari = (a) => (a.artikel_status === 'approved' ? 'published' : a.artikel_status);
const keterangan = (a) =>
  ({ rejected: a.admin_comment || 'Tanpa catatan', published: tanggal(a.created_at) })[lajurDari(a)] || `Masuk ${lamaMenunggu(a.created_at)}${lamaMenunggu(a.created_at) === 'hari ini' ? '' : ' lalu'}`;

export default function PapanPage() {
  const sesi = useSesi();
  const { artikel, setArtikel, error, setError } = useDaftar(sesi);
  const [cari, setCari] = useState('');
  const [buka, setBuka] = useState('pending');
  const [pilih, setPilih] = useState(null);
  const [seret, setSeret] = useState(null);
  const [menolak, setMenolak] = useState(null);

  if (!artikel) return error ? <Galat teks={error} /> : <Memuat teks="Memuat artikel..." />;

  const kata = cari.trim().toLowerCase();
  const tampil = artikel.filter((a) => [a.titleartikel, a.kontenartikel, a.penulisartikel].some((t) => (t || '').toLowerCase().includes(kata)));
  const aktif = artikel.find((a) => a.idartikel === pilih);

  const simpan = async (a, status, catatan = null) => {
    const baru = await ubahArtikel(a.idartikel, { artikel_status: status, admin_comment: catatan });
    setError(baru ? null : 'Status gagal diubah. Coba lagi.');
    if (!baru) return false;
    setArtikel(artikel.map((x) => (x.idartikel === baru.idartikel ? baru : x)));
    setMenolak(null);
    setBuka(status);
    return true;
  };
  const pindah = (a, status) => {
    if (!a || lajurDari(a) === status) return;
    if (status === 'rejected') setMenolak(a);
    else simpan(a, status);
  };
  const hapus = async (a) => {
    if (!window.confirm(`Hapus artikel "${a.titleartikel}"? Artikel yang dihapus tidak bisa dikembalikan.`)) return;
    const { data, error } = await supabase.from('artikel').delete().eq('idartikel', a.idartikel).select('idartikel');
    if (error || !data?.length) return setError('Artikel gagal dihapus. Coba lagi.');
    setError(null);
    setPilih(null);
    setArtikel(artikel.filter((x) => x.idartikel !== a.idartikel));
  };

  return (
    <>
      <div className="jd3">
        <h1>{sesi.admin ? 'Artikel' : 'Artikel saya'}</h1>
        <div className="cari"><Search aria-hidden="true" /><input type="search" aria-label="Cari artikel" placeholder={sesi.admin ? 'Cari judul, isi, atau penulis' : 'Cari judul atau isi'} value={cari} onChange={(e) => setCari(e.target.value)} /></div>
      </div>
      {error && <div className="mb-4"><Galat teks={error} /></div>}
      <div className="tab4 lg:!hidden" role="group" aria-label="Status artikel">
        {LAJUR.map((l) => <button key={l.id} type="button" className={buka === l.id ? 'buka' : ''} aria-pressed={buka === l.id} onClick={() => setBuka(l.id)}>{l.nama} <b>{tampil.filter((a) => lajurDari(a) === l.id).length}</b></button>)}
      </div>
      <div className="papan">
        {LAJUR.map((l) => {
          const isi = tampil.filter((a) => lajurDari(a) === l.id);
          return (
            <section
              key={l.id}
              aria-label={l.nama}
              className={`lajur ${l.kelas} ${buka === l.id ? 'buka' : ''}`}
              onDragOver={sesi.admin ? (e) => e.preventDefault() : undefined}
              onDrop={() => { pindah(artikel.find((a) => a.idartikel === seret), l.id); setSeret(null); }}
            >
              <h2>{l.nama} <span>{isi.length}</span></h2>
              {isi.map((a) => (
                <button
                  key={a.idartikel}
                  type="button"
                  draggable={sesi.admin}
                  className={`lbr ${a.idartikel === pilih ? 'pilih' : ''}`}
                  aria-pressed={a.idartikel === pilih}
                  onDragStart={() => { setSeret(a.idartikel); setPilih(a.idartikel); }}
                  onClick={() => setPilih(a.idartikel)}
                >
                  <span className="topik">{a.kategori || 'Tanpa topik'}</span>
                  <strong className="break-words">{a.titleartikel}</strong>
                  <small className="line-clamp-2 break-words">{keterangan(a)}</small>
                </button>
              ))}
              {!isi.length && <p className="ksg">{kata ? 'Tidak ada yang cocok di sini.' : 'Tidak ada artikel di sini.'}</p>}
            </section>
          );
        })}
      </div>
      <div className="bilah lg:sticky lg:bottom-4 lg:shadow-lg" role="region" aria-label="Artikel terpilih">
        {aktif ? (
          <>
            <p className="min-w-0 break-words">{sesi.admin ? <>Pindahkan <strong>{aktif.titleartikel}</strong> ke</> : <strong>{aktif.titleartikel}</strong>}</p>
            <div>
              {sesi.admin && LAJUR.filter((l) => l.id !== lajurDari(aktif)).map((l) => <button key={l.id} type="button" className="t t2" onClick={() => pindah(aktif, l.id)}>{l.nama}</button>)}
              <button type="button" className="t t3" onClick={() => hapus(aktif)}>Hapus</button>
              <Link className="t t1" href={`/dasbor/artikel/${aktif.idartikel}`}>Buka</Link>
            </div>
          </>
        ) : <p className="py-2">Pilih satu artikel untuk membuka{sesi.admin ? ', memindahkan,' : ''} atau menghapusnya.</p>}
      </div>
      {menolak && <Kembalikan judul={menolak.titleartikel} onBatal={() => setMenolak(null)} onKirim={(alasan) => simpan(menolak, 'rejected', alasan)} />}
    </>
  );
}
