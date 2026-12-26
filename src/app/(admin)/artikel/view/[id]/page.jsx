'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import supabase from '@/lib/supabase';
import useArtikel from '@/lib/useArtikel';
import { STATUS_TERBIT, tanggal } from '@/lib/artikel';
import { useSesi } from '@/components/AdminShell';
import AdminCommentForm from '@/components/admincommentform';
import GambarArtikel from '@/components/GambarArtikel';
import IsiArtikel from '@/components/IsiArtikel';
import { Galat, Memuat } from '@/components/Kabar';
import LabelStatus from '@/components/LabelStatus';

const LANGKAH = {
  pending: [['reviewed', 'Tandai Ditinjau'], ['approved', 'Setujui']],
  reviewed: [['approved', 'Setujui']],
  approved: [['published', 'Publikasikan']],
};

export default function ViewArtikelPage() {
  const { id } = useParams();
  const sesi = useSesi();
  const { artikel, setArtikel, error } = useArtikel(id, sesi);
  const [menolak, setMenolak] = useState(false);
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(null);

  const ubah = async (perubahan) => {
    setProses(true);
    setGagal(null);
    const { data, error } = await supabase.from('artikel').update(perubahan).eq('idartikel', id).select('*').maybeSingle();
    setProses(false);
    if (error || !data) {
      setGagal('Status gagal diubah. Coba lagi.');
      return false;
    }
    setArtikel(data);
    return true;
  };

  if (error) return <Galat teks={error} />;
  if (!artikel) return <Memuat teks="Memuat artikel..." />;

  const bisaDitolak = ['pending', 'reviewed'].includes(artikel.artikel_status);

  return (
    <>
      <Link href="/artikel" className="inline-flex min-h-[44px] items-center gap-2 font-medium text-blue-700 hover:underline">
        <ArrowLeft size={18} aria-hidden="true" /> Semua artikel
      </Link>

      <div className="mt-2 rounded-xl border border-slate-200 bg-white p-4 sm:p-8">
        <div className="flex flex-wrap items-center gap-3" aria-live="polite">
          <LabelStatus status={artikel.artikel_status} />
          {STATUS_TERBIT.includes(artikel.artikel_status) && (
            <Link href={`/artikelpage/${artikel.idartikel}`} className="inline-flex min-h-[44px] items-center font-medium text-blue-700 hover:underline">Lihat di situs</Link>
          )}
        </div>

        {artikel.artikel_status === 'rejected' && artikel.admin_comment && (
          <div className="mt-4 rounded-lg bg-red-50 p-4 text-red-900">
            <p className="font-semibold">Alasan penolakan</p>
            <p className="mt-1 whitespace-pre-line break-words">{artikel.admin_comment}</p>
          </div>
        )}

        {sesi.admin && (LANGKAH[artikel.artikel_status] || bisaDitolak) && (
          <div className="mt-4 flex flex-wrap gap-3 border-b border-slate-200 pb-6">
            {(LANGKAH[artikel.artikel_status] || []).map(([status, label]) => (
              <button key={status} type="button" disabled={proses} onClick={() => ubah({ artikel_status: status })} className={status === 'reviewed' ? 'tombol-garis' : 'tombol-utama'}>{label}</button>
            ))}
            {bisaDitolak && (
              <button type="button" disabled={proses} onClick={() => setMenolak(true)} className="tombol border border-red-300 text-red-700 hover:bg-red-50">Tolak</button>
            )}
          </div>
        )}
        {gagal && <div className="mt-4"><Galat teks={gagal} /></div>}

        <article className="mt-6 max-w-3xl">
          <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl">{artikel.titleartikel}</h1>
          <p className="mt-2 break-words text-sm">{tanggal(artikel.created_at)}, oleh {artikel.penulisartikel || 'penulis tidak tercatat'}</p>
          {artikel.gambar_artikel && <GambarArtikel src={artikel.gambar_artikel} className="mt-6 aspect-video w-full rounded-xl" />}
          <IsiArtikel teks={artikel.kontenartikel} className="mt-6" />
        </article>
      </div>

      {menolak && (
        <AdminCommentForm
          onBatal={() => setMenolak(false)}
          onTolak={async (alasan) => {
            const berhasil = await ubah({ artikel_status: 'rejected', admin_comment: alasan });
            if (berhasil) setMenolak(false);
            return berhasil;
          }}
        />
      )}
    </>
  );
}
