'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Upload, X } from 'lucide-react';
import supabase from '@/lib/supabase';
import { blok, polos, TOPIK } from '@/lib/artikel';
import { Blok } from './IsiArtikel';
import { Galat } from './Kabar';
import Kolom from './Kolom';
import Telepon from './Telepon';

const TIPE = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp' };
const MAKS = 2 * 1024 * 1024;
// NIK dan nomor rekening berupa 10 sampai 16 angka berurutan. Angka di dalam alamat situs dilewati.
const ANGKA = /(?<![\w/.-])\d{10,16}(?!\w)/g;

const unggah = async (berkas) => {
  const nama = `${crypto.randomUUID()}.${TIPE[berkas.type]}`;
  const { error } = await supabase.storage.from('artikel').upload(nama, berkas, { cacheControl: '3600' });
  if (error) throw new Error('Foto gagal diunggah. Coba lagi atau lanjutkan tanpa foto.');
  return supabase.storage.from('artikel').getPublicUrl(nama).data.publicUrl;
};

// onSimpan menerima data artikel dan melempar Error bila gagal.
export default function FormArtikel({ judulHalaman, artikel, topikAwal = '', labelSimpan, onSimpan }) {
  const [judul, setJudul] = useState(artikel?.titleartikel || '');
  const [konten, setKonten] = useState(artikel?.kontenartikel || '');
  const [topik, setTopik] = useState(artikel?.kategori || topikAwal);
  const [gambar, setGambar] = useState(artikel?.gambar_artikel || null);
  const [berkas, setBerkas] = useState(null);
  const [miring, setMiring] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [error, setError] = useState(null);
  const angka = konten.match(ANGKA)?.[0];
  const kata = polos(konten).split(' ').filter(Boolean).length;

  useEffect(() => () => {
    if (gambar?.startsWith('blob:')) URL.revokeObjectURL(gambar);
  }, [gambar]);

  const pilihGambar = (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!TIPE[file.type]) return setError('Format foto harus JPG, PNG, GIF, atau WEBP.');
    if (file.size > MAKS) return setError('Ukuran foto maksimal 2 MB.');
    setError(null);
    setBerkas(file);
    setGambar(URL.createObjectURL(file));
  };

  const kirim = async (e) => {
    e.preventDefault();
    if (!topik) return setError('Pilih satu topik dulu.');
    setMenyimpan(true);
    setError(null);
    try {
      await onSimpan({
        titleartikel: judul.trim(),
        kontenartikel: konten.trim(),
        kategori: topik,
        gambar_artikel: berkas ? await unggah(berkas) : gambar,
      });
    } catch (err) {
      setError(err.message);
      setMenyimpan(false);
    }
  };

  return (
    <div className="tls3">
      <section>
        <h1>{judulHalaman}</h1>
        <form onSubmit={kirim} className="flex flex-col gap-5">
          <Kolom id="judul" label="Judul" value={judul} onChange={setJudul} />
          <div>
            <span className="lb" id="label-topik">Topik</span>
            <div className="keping" role="group" aria-labelledby="label-topik">
              {TOPIK.map(({ nama }) => <button key={nama} type="button" className={nama === topik ? 'aktif' : ''} aria-pressed={nama === topik} onClick={() => setTopik(nama)}>{nama}</button>)}
            </div>
          </div>
          <div className="f">
            <label htmlFor="konten">Isi artikel</label>
            <textarea id="konten" required rows={12} value={konten} onChange={(e) => setKonten(e.target.value)} aria-describedby="konten-bantuan" placeholder="Ceritakan apa yang terjadi, tandanya, dan cara menghindarinya" />
            <small id="konten-bantuan">{kata} kata. Baris kosong memulai paragraf baru. Tulis <code>## </code> untuk judul bagian, <code>- </code> untuk daftar, dan <code>==kata==</code> untuk menandai bahaya.</small>
          </div>
          {angka && (
            <div className="awas" role="status">
              <p><strong>Ada deretan angka panjang: <mark>{angka}</mark></strong><br />Kalau ini NIK atau nomor rekening, samarkan dulu sebelum dikirim.</p>
              <button type="button" className="t t2" onClick={() => setKonten(konten.replace(ANGKA, (x) => x.slice(0, 4) + '*'.repeat(x.length - 4)))}>Samarkan</button>
            </div>
          )}
          <div>
            <span className="lb">Foto (opsional)</span>
            {gambar && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={gambar} alt="Pratinjau foto artikel" className="foto-form mb-3" />
            )}
            <div className="flex flex-wrap gap-3">
              <label className="t t2 cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-blue-600">
                <Upload aria-hidden="true" /> {gambar ? 'Ganti Foto' : 'Pilih Foto'}
                <input type="file" accept={Object.keys(TIPE).join(',')} onChange={pilihGambar} className="sr-only" />
              </label>
              {gambar && <button type="button" className="t t2" onClick={() => { setGambar(null); setBerkas(null); }}><X aria-hidden="true" /> Hapus Foto</button>}
            </div>
            <p className="kecil mt-2">JPG, PNG, GIF, atau WEBP. Maksimal 2 MB.</p>
          </div>
          {error && <Galat teks={error} />}
          <div className="kirim">
            <button type="submit" disabled={menyimpan} className="t t1">{menyimpan ? 'Menyimpan...' : labelSimpan}</button>
            <Link href="/dasbor/artikel" className="t t2">Batal</Link>
          </div>
        </form>
      </section>
      <section className="lihat" aria-label="Tampilan di HP pembaca">
        <div className="dunia dd">
          <div className="putar" style={{ transform: `rotateX(4deg) rotateY(${miring ? -20 : 0}deg)`, transition: 'transform .7s cubic-bezier(.2,.8,.2,1)' }}>
            <Telepon>
              <div className="bacaan">
                <span className="topik">{topik || 'Topik'}</span>
                <h2 className="break-words">{judul || 'Judul artikel'}</h2>
                {blok(konten).map((b, i) => <Blok key={i} teks={b} />)}
              </div>
            </Telepon>
          </div>
        </div>
        <p className="kecil">Beginilah pembaca melihatnya di HP.</p>
        <button type="button" className="t t2" onClick={() => setMiring(!miring)}>{miring ? 'Hadapkan ke Depan' : 'Miringkan'}</button>
      </section>
    </div>
  );
}
