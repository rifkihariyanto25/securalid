'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import GambarArtikel from '@/components/GambarArtikel';
import IsiArtikel from '@/components/IsiArtikel';
import supabase from '@/lib/supabase';
import { STATUS_TERBIT, tanggal } from '@/lib/artikel';

export default function ArticlePage() {
  const { id } = useParams();
  const [artikel, setArtikel] = useState(null);
  const [status, setStatus] = useState('memuat');

  useEffect(() => {
    supabase
      .from('artikel')
      .select('idartikel, titleartikel, kontenartikel, gambar_artikel, created_at')
      .eq('idartikel', id)
      .in('artikel_status', STATUS_TERBIT)
      .maybeSingle()
      .then(({ data, error }) => {
        setArtikel(data);
        setStatus(error ? 'gagal' : data ? 'siap' : 'kosong');
      });
  }, [id]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-grow px-4 py-8 sm:px-6 md:py-12">
        <Link href="/artikelpage" className="inline-flex min-h-[44px] items-center gap-2 font-medium text-blue-700 hover:underline">
          <ArrowLeft size={18} aria-hidden="true" /> Semua artikel
        </Link>

        {status === 'memuat' && (
          <p className="flex items-center justify-center gap-3 py-16" role="status">
            <Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> Memuat artikel...
          </p>
        )}

        {(status === 'kosong' || status === 'gagal') && (
          <div className="py-12 text-center">
            <h1 className="text-2xl font-bold text-slate-900">
              {status === 'kosong' ? 'Artikel tidak ditemukan' : 'Artikel gagal dimuat'}
            </h1>
            <p className="mt-3">
              {status === 'kosong'
                ? 'Artikel ini mungkin sudah dihapus atau belum terbit.'
                : 'Periksa koneksi internet Anda, lalu muat ulang halaman.'}
            </p>
          </div>
        )}

        {status === 'siap' && (
          <article className="mt-4">
            <h1 className="break-words text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">{artikel.titleartikel}</h1>
            <time dateTime={artikel.created_at} className="mt-3 block text-slate-600">{tanggal(artikel.created_at)}</time>
            <GambarArtikel src={artikel.gambar_artikel} className="mt-6 aspect-video w-full rounded-xl" />
            <IsiArtikel teks={artikel.kontenartikel} className="mt-8 text-lg" />
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
