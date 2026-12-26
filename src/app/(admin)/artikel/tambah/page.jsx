'use client';

import { useRouter } from 'next/navigation';
import supabase from '@/lib/supabase';
import { useSesi } from '@/components/AdminShell';
import ArtikelForm from '@/components/artikelform';
import { JudulHalaman } from '@/components/Kabar';

export default function TambahArtikelPage() {
  const router = useRouter();
  const { email } = useSesi();

  const simpan = async (data) => {
    const { error } = await supabase
      .from('artikel')
      .insert([{ ...data, penulisartikel: email, artikel_status: 'pending' }]);
    if (error) throw new Error('Artikel gagal disimpan. Coba lagi.');
    router.push('/artikel');
  };

  return (
    <>
      <JudulHalaman judul="Tulis artikel" keterangan="Artikel terbit setelah disetujui admin." />
      <ArtikelForm labelSimpan="Kirim untuk Ditinjau" onSimpan={simpan} />
    </>
  );
}
