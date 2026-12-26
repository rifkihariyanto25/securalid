'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import supabase from '@/lib/supabase';
import { TOPIK } from '@/lib/artikel';
import { useSesi } from '@/components/AdminShell';
import FormArtikel from '@/components/FormArtikel';

function Tulis() {
  const router = useRouter();
  const { email } = useSesi();
  const topik = useSearchParams().get('topik');

  const simpan = async (data) => {
    const { error } = await supabase.from('artikel').insert([{ ...data, penulisartikel: email, artikel_status: 'pending' }]);
    if (error) throw new Error('Artikel gagal disimpan. Coba lagi.');
    router.push('/dasbor/artikel');
  };

  return <FormArtikel judulHalaman="Tulis artikel" topikAwal={TOPIK.some((t) => t.nama === topik) ? topik : ''} labelSimpan="Kirim untuk Ditinjau" onSimpan={simpan} />;
}

export default function TulisPage() {
  return <Suspense><Tulis /></Suspense>;
}
