'use client';

import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import ArticleCard from '@/components/ArticleCard';
import supabase from '@/lib/supabase';
import { STATUS_TERBIT } from '@/lib/artikel';

export default function ArticlesPage() {
  const [artikel, setArtikel] = useState(null);
  const [gagal, setGagal] = useState(false);

  const muat = useCallback(async () => {
    setGagal(false);
    // Email penulis sengaja tidak diambil agar tidak tampil ke publik.
    const { data, error } = await supabase
      .from('artikel')
      .select('idartikel, titleartikel, kontenartikel, gambar_artikel, created_at')
      .in('artikel_status', STATUS_TERBIT)
      .order('created_at', { ascending: false });
    if (error) setGagal(true);
    else setArtikel(data);
  }, []);

  useEffect(() => { muat(); }, [muat]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-grow px-4 py-10 sm:px-6 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Artikel</h1>
        <p className="mt-3 text-lg">Bacaan tentang keamanan digital dan perlindungan data pribadi.</p>

        <div className="mt-8" aria-live="polite">
          {gagal ? (
            <div className="rounded-xl bg-slate-100 px-6 py-12 text-center">
              <p className="text-lg font-medium text-slate-900">Artikel gagal dimuat</p>
              <p className="mt-2">Periksa koneksi internet Anda, lalu coba lagi.</p>
              <button type="button" onClick={muat} className="tombol-utama mt-5">Coba Lagi</button>
            </div>
          ) : !artikel ? (
            <p className="flex items-center justify-center gap-3 py-16">
              <Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> Memuat artikel...
            </p>
          ) : artikel.length === 0 ? (
            <div className="rounded-xl bg-slate-100 px-6 py-12 text-center">
              <p className="text-lg font-medium text-slate-900">Belum ada artikel yang terbit</p>
              <p className="mt-2">Artikel tampil di sini setelah disetujui admin.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <ArticleCard artikel={artikel[0]} utama />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artikel.slice(1).map((item) => <ArticleCard key={item.idartikel} artikel={item} />)}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
