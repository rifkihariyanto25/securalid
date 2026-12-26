'use client';

import { useParams, useRouter } from 'next/navigation';
import supabase from '@/lib/supabase';
import useArtikel from '@/lib/useArtikel';
import { useSesi } from '@/components/AdminShell';
import ArtikelForm from '@/components/artikelform';
import { Galat, JudulHalaman, Memuat } from '@/components/Kabar';

export default function EditArtikelPage() {
  const router = useRouter();
  const { id } = useParams();
  const sesi = useSesi();
  const { artikel, error } = useArtikel(id, sesi);
  const terkunci = artikel && !sesi.admin && !['pending', 'rejected'].includes(artikel.artikel_status);

  const simpan = async (data) => {
    // Perubahan dari penulis selalu ditinjau ulang, termasuk artikel yang pernah ditolak.
    const perubahan = sesi.admin ? data : { ...data, artikel_status: 'pending' };
    const { data: hasil, error } = await supabase
      .from('artikel')
      .update(perubahan)
      .eq('idartikel', id)
      .select('idartikel');
    if (error || !hasil?.length) throw new Error('Perubahan gagal disimpan. Coba lagi.');
    router.push('/artikel');
  };

  return (
    <>
      <JudulHalaman judul="Ubah artikel" keterangan={sesi.admin ? undefined : 'Setelah disimpan, artikel masuk antrean tinjauan admin.'} />
      {error ? <Galat teks={error} /> : terkunci ? <Galat teks="Artikel yang sudah ditinjau atau terbit hanya bisa diubah admin." /> : artikel ? (
        <ArtikelForm artikel={artikel} labelSimpan="Simpan Perubahan" onSimpan={simpan} />
      ) : <Memuat />}
    </>
  );
}
