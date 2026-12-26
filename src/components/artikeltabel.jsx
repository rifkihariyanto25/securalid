'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import supabase from '@/lib/supabase';
import { STATUS, tanggal } from '@/lib/artikel';
import { useSesi } from './AdminShell';
import { Galat, JudulHalaman, Memuat } from './Kabar';
import LabelStatus from './LabelStatus';

const PER_HALAMAN = 10;
const AKSI = 'flex h-11 w-11 items-center justify-center rounded-lg hover:bg-slate-100';

export default function ArtikelTabel() {
  const { admin, email } = useSesi();
  const [artikel, setArtikel] = useState(null);
  const [error, setError] = useState(null);
  const [cari, setCari] = useState('');
  const [status, setStatus] = useState('');
  const [halaman, setHalaman] = useState(1);

  const muat = useCallback(async () => {
    let kueri = supabase.from('artikel').select('*').order('created_at', { ascending: false });
    if (!admin) kueri = kueri.eq('penulisartikel', email);
    const { data, error } = await kueri;
    if (error) setError('Data artikel gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
    else setArtikel(data);
  }, [admin, email]);

  useEffect(() => { muat(); }, [muat]);

  const hapus = async (item) => {
    if (!window.confirm(`Hapus artikel "${item.titleartikel}"? Artikel yang dihapus tidak bisa dikembalikan.`)) return;
    const { data, error } = await supabase.from('artikel').delete().eq('idartikel', item.idartikel).select('idartikel');
    if (error || !data?.length) setError('Artikel gagal dihapus. Coba lagi.');
    else {
      setError(null);
      muat();
    }
  };

  const kata = cari.trim().toLowerCase();
  const hasil = (artikel || []).filter(
    (a) =>
      (!status || a.artikel_status === status) &&
      [a.titleartikel, a.penulisartikel, a.kontenartikel].some((t) => (t || '').toLowerCase().includes(kata))
  );
  const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
  const kini = Math.min(halaman, jumlahHalaman);
  const tampil = hasil.slice((kini - 1) * PER_HALAMAN, kini * PER_HALAMAN);

  return (
    <>
      <JudulHalaman judul="Artikel" keterangan={admin ? 'Tinjau dan kelola semua artikel.' : 'Artikel yang Anda tulis.'}>
        <Link href="/artikel/tambah" className="tombol-utama"><Plus size={18} aria-hidden="true" /> Tulis Artikel</Link>
      </JudulHalaman>

      {error && <div className="mb-4"><Galat teks={error} /></div>}

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" aria-hidden="true" />
          <input
            type="search"
            aria-label="Cari artikel"
            placeholder={admin ? 'Cari judul, isi, atau penulis' : 'Cari judul atau isi'}
            value={cari}
            onChange={(e) => { setCari(e.target.value); setHalaman(1); }}
            className="isian pl-10"
          />
        </div>
        <select aria-label="Saring status" value={status} onChange={(e) => { setStatus(e.target.value); setHalaman(1); }} className="isian sm:w-52">
          <option value="">Semua status</option>
          {Object.entries(STATUS).map(([nilai, { teks }]) => <option key={nilai} value={nilai}>{teks}</option>)}
        </select>
      </div>

      {!artikel ? (
        !error && <Memuat />
      ) : tampil.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="font-medium text-slate-900">{artikel.length ? 'Tidak ada artikel yang cocok' : 'Belum ada artikel'}</p>
          <p className="mt-1">{artikel.length ? 'Ubah kata kunci atau status.' : 'Pilih Tulis Artikel untuk membuat yang pertama.'}</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {tampil.map((item) => (
            <li key={item.idartikel} className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-6 md:px-6">
              <div className="min-w-0 flex-1">
                <h2 className="break-words font-semibold text-slate-900">
                  <Link href={`/artikel/view/${item.idartikel}`} className="hover:text-blue-700 hover:underline">{item.titleartikel}</Link>
                </h2>
                <p className="mt-1 break-words text-sm">
                  {tanggal(item.created_at)}{admin && `, oleh ${item.penulisartikel || 'penulis tidak tercatat'}`}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <LabelStatus status={item.artikel_status} />
                <div className="flex">
                  <Link href={`/artikel/view/${item.idartikel}`} aria-label={`Lihat ${item.titleartikel}`} title="Lihat" className={`${AKSI} text-slate-700`}><Eye size={20} aria-hidden="true" /></Link>
                  {(admin || ['pending', 'rejected'].includes(item.artikel_status)) && (
                    <Link href={`/artikel/edit/${item.idartikel}`} aria-label={`Ubah ${item.titleartikel}`} title="Ubah" className={`${AKSI} text-slate-700`}><Pencil size={20} aria-hidden="true" /></Link>
                  )}
                  <button type="button" onClick={() => hapus(item)} aria-label={`Hapus ${item.titleartikel}`} title="Hapus" className={`${AKSI} text-red-700`}><Trash2 size={20} aria-hidden="true" /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {jumlahHalaman > 1 && (
        <nav aria-label="Halaman artikel" className="mt-6 flex items-center justify-between gap-4">
          <button type="button" onClick={() => setHalaman(kini - 1)} disabled={kini === 1} className="tombol-garis">Sebelumnya</button>
          <p aria-live="polite">Halaman {kini} dari {jumlahHalaman}</p>
          <button type="button" onClick={() => setHalaman(kini + 1)} disabled={kini === jumlahHalaman} className="tombol-garis">Berikutnya</button>
        </nav>
      )}
    </>
  );
}
