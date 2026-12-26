'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useSesi } from '@/components/AdminShell';
import GambarArtikel from '@/components/GambarArtikel';
import { Blok } from '@/components/IsiArtikel';
import { Galat, Memuat } from '@/components/Kabar';
import { alamatArtikel, blok, STATUS, STATUS_TERBIT, tanggal } from '@/lib/artikel';
import { ubahArtikel } from '@/lib/ubahArtikel';
import useArtikel from '@/lib/useArtikel';

const SYARAT = ['Faktanya bisa diperiksa', 'Sumbernya disebutkan', 'Tidak memuat data pribadi orang lain', 'Bahasanya mudah dipahami'];

export default function TinjauPage() {
  const { id } = useParams();
  const sesi = useSesi();
  const { artikel, setArtikel, error } = useArtikel(id, sesi);
  const [paragraf, setParagraf] = useState(0);
  const [catatan, setCatatan] = useState({});
  const [cek, setCek] = useState([]);
  const [hp, setHp] = useState(false);
  const [proses, setProses] = useState(false);
  const [kabar, setKabar] = useState(null);
  const [gagal, setGagal] = useState(false);

  if (error) return <Galat teks={error} />;
  if (!artikel) return <Memuat teks="Memuat artikel..." />;

  const terbit = STATUS_TERBIT.includes(artikel.artikel_status);
  const isi = Object.entries(catatan).filter(([, t]) => t.trim());
  const kurang = SYARAT.length - cek.length;
  const bisaUbah = sesi.admin || ['pending', 'rejected'].includes(artikel.artikel_status);

  const simpan = async (perubahan, pesan) => {
    setProses(true);
    const baru = await ubahArtikel(id, perubahan);
    setProses(false);
    setGagal(!baru);
    setKabar(baru ? pesan : null);
    if (baru) setArtikel(baru);
  };
  const kembalikan = () =>
    simpan({ artikel_status: 'rejected', admin_comment: isi.map(([i, t]) => `Paragraf ${Number(i) + 1}: ${t.trim()}`).join('\n') }, 'Artikel dikembalikan ke penulis beserta catatan Anda.');

  return (
    <div className="tj">
      <section className="naskah">
        <div className="alat">
          <Link href="/dasbor/artikel" className="mundur"><ArrowLeft size={20} aria-hidden="true" /> Artikel</Link>
          <div className="keping !hidden lg:!flex" role="group" aria-label="Lebar tampilan">
            {[['Laptop', false], ['HP', true]].map(([label, nilai]) => <button key={label} type="button" aria-pressed={hp === nilai} className={hp === nilai ? 'aktif' : ''} onClick={() => setHp(nilai)}>{label}</button>)}
          </div>
        </div>
        <article style={{ maxWidth: hp ? 390 : 720 }}>
          {artikel.kategori && <span className="topik">{artikel.kategori}</span>}
          <h1 className="break-words">{artikel.titleartikel}</h1>
          <p className="kecil break-words">{tanggal(artikel.created_at)}, oleh {artikel.penulisartikel || 'penulis tidak tercatat'}</p>
          <GambarArtikel src={artikel.gambar_artikel} className="mt-5" />
          <div className="mt-5">
            {blok(artikel.kontenartikel).map((teks, i) => (
              <div key={i} className={`par ${sesi.admin && i === paragraf ? 'pilih' : ''} ${catatan[i]?.trim() ? 'ada' : ''}`}>
                {sesi.admin && <button type="button" aria-pressed={i === paragraf} aria-label={`Catat paragraf ${i + 1}`} onClick={() => setParagraf(i)} />}
                <div className="isi"><Blok teks={teks} /></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <aside className="putus lg:sticky lg:top-5">
        <p className="mb-4 flex flex-wrap items-center gap-x-4" aria-live="polite">
          <span className={`st ${STATUS[artikel.artikel_status].kelas}`}>{STATUS[artikel.artikel_status].teks}</span>
          {terbit && <Link href={alamatArtikel(artikel)} className="inline-flex min-h-[44px] items-center font-semibold">Lihat di situs</Link>}
        </p>
        {kabar && <p role="status" className="mb-4 rounded-lg bg-[#D3F3DF] px-4 py-3 text-[#14532D]">{kabar}</p>}
        {gagal && <div className="mb-4"><Galat teks="Keputusan gagal disimpan. Coba lagi." /></div>}
        {artikel.artikel_status === 'rejected' && artikel.admin_comment && (
          <div className="mb-5"><h2>Catatan untuk penulis</h2><p className="mt-1 whitespace-pre-line break-words">{artikel.admin_comment}</p></div>
        )}
        {sesi.admin && (
          <>
            <h2>Catatan untuk paragraf {paragraf + 1}</h2>
            <div className="f">
              <label className="kecil" htmlFor="catatan">Pilih paragraf lain di naskah untuk menambah catatan.</label>
              <textarea id="catatan" rows={3} placeholder="Tidak ada catatan" value={catatan[paragraf] || ''} onChange={(e) => setCatatan({ ...catatan, [paragraf]: e.target.value })} />
            </div>
            {!terbit && (
              <>
                <h2 className="!mt-6">Sebelum terbit</h2>
                <ul className="syarat">
                  {SYARAT.map((s) => <li key={s}><label><input type="checkbox" checked={cek.includes(s)} onChange={() => setCek(cek.includes(s) ? cek.filter((x) => x !== s) : [...cek, s])} /> {s}</label></li>)}
                </ul>
                <p className="kecil mb-4 mt-3" aria-live="polite">{kurang ? `${kurang} syarat belum terpenuhi.` : 'Semua syarat terpenuhi.'}</p>
                <button type="button" className="t t1 penuh" disabled={proses || kurang > 0} onClick={() => simpan({ artikel_status: 'published', admin_comment: null }, 'Artikel sudah terbit. Di situs muncul dalam beberapa menit.')}>Setujui dan Terbitkan</button>
              </>
            )}
            <button type="button" className="t t3 penuh mt-2.5" disabled={proses || !isi.length} onClick={kembalikan}>{terbit ? 'Tarik' : 'Kembalikan'}{isi.length ? ` dengan ${isi.length} Catatan` : ', Isi Catatan Dulu'}</button>
          </>
        )}
        {bisaUbah && <Link href={`/dasbor/tulis/${artikel.idartikel}`} className="t t2 penuh mt-2.5">Ubah Isi</Link>}
      </aside>
    </div>
  );
}
