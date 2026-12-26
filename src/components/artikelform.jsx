'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Upload, X } from 'lucide-react';
import supabase from '@/lib/supabase';
import { Galat } from './Kabar';
import Kolom from './Kolom';

const TIPE = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp' };
const MAKS = 2 * 1024 * 1024;

const unggah = async (berkas) => {
  const nama = `${crypto.randomUUID()}.${TIPE[berkas.type]}`;
  const { error } = await supabase.storage.from('artikel').upload(nama, berkas, { cacheControl: '3600' });
  if (error) throw new Error('Gambar gagal diunggah. Coba lagi atau lanjutkan tanpa gambar.');
  return supabase.storage.from('artikel').getPublicUrl(nama).data.publicUrl;
};

// onSimpan menerima data artikel dan melempar Error bila gagal.
export default function ArtikelForm({ artikel, labelSimpan, onSimpan }) {
  const [judul, setJudul] = useState(artikel?.titleartikel || '');
  const [konten, setKonten] = useState(artikel?.kontenartikel || '');
  const [gambar, setGambar] = useState(artikel?.gambar_artikel || null);
  const [berkas, setBerkas] = useState(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => () => {
    if (gambar?.startsWith('blob:')) URL.revokeObjectURL(gambar);
  }, [gambar]);

  const pilihGambar = (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!TIPE[file.type]) return setError('Format gambar harus JPG, PNG, GIF, atau WEBP.');
    if (file.size > MAKS) return setError('Ukuran gambar maksimal 2 MB.');
    setError(null);
    setBerkas(file);
    setGambar(URL.createObjectURL(file));
  };

  const kirim = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setError(null);
    try {
      await onSimpan({
        titleartikel: judul.trim(),
        kontenartikel: konten.trim(),
        gambar_artikel: berkas ? await unggah(berkas) : gambar,
      });
    } catch (err) {
      setError(err.message);
      setMenyimpan(false);
    }
  };

  return (
    <form onSubmit={kirim} className="space-y-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <Kolom id="judul" label="Judul" value={judul} onChange={setJudul} />

      <div>
        <label htmlFor="konten" className="mb-1.5 block font-medium text-slate-900">Isi artikel</label>
        <textarea id="konten" required rows={14} value={konten} onChange={(e) => setKonten(e.target.value)} aria-describedby="konten-bantuan" className="isian leading-relaxed" />
        <p id="konten-bantuan" className="mt-1.5 text-sm text-slate-600">Beri satu baris kosong untuk memulai paragraf baru.</p>
      </div>

      <div>
        <p className="mb-1.5 font-medium text-slate-900">Gambar (opsional)</p>
        {gambar && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={gambar} alt="Pratinjau gambar artikel" className="mb-3 aspect-video w-full max-w-md rounded-lg object-cover" />
        )}
        <div className="flex flex-wrap gap-3">
          <label className="tombol-garis cursor-pointer focus-within:ring-2 focus-within:ring-blue-600">
            <Upload size={18} aria-hidden="true" /> {gambar ? 'Ganti Gambar' : 'Pilih Gambar'}
            <input type="file" accept={Object.keys(TIPE).join(',')} onChange={pilihGambar} className="sr-only" />
          </label>
          {gambar && (
            <button type="button" onClick={() => { setGambar(null); setBerkas(null); }} className="tombol-garis"><X size={18} aria-hidden="true" /> Hapus Gambar</button>
          )}
        </div>
        <p className="mt-1.5 text-sm text-slate-600">JPG, PNG, GIF, atau WEBP. Maksimal 2 MB.</p>
      </div>

      {error && <Galat teks={error} />}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/artikel" className="tombol-garis">Batal</Link>
        <button type="submit" disabled={menyimpan} className="tombol-utama">{menyimpan ? 'Menyimpan...' : labelSimpan}</button>
      </div>
    </form>
  );
}
