'use client';

import { useParams, useRouter } from 'next/navigation';
import { useSesi } from '@/components/AdminShell';
import FormArtikel from '@/components/FormArtikel';
import { Galat, Memuat } from '@/components/Kabar';
import { ubahArtikel } from '@/lib/ubahArtikel';
import useArtikel from '@/lib/useArtikel';

export default function UbahPage() {
  const router = useRouter();
  const { id } = useParams();
  const sesi = useSesi();
  const { artikel, error } = useArtikel(id, sesi);

  if (error) return <Galat teks={error} />;
  if (!artikel) return <Memuat teks="Memuat artikel..." />;
  if (!sesi.admin && !['pending', 'rejected'].includes(artikel.artikel_status)) return <Galat teks="Artikel yang sedang diperiksa atau sudah terbit hanya bisa diubah admin." />;

  const simpan = async (data) => {
    // Perubahan dari penulis selalu ditinjau ulang, termasuk artikel yang pernah dikembalikan.
    if (!(await ubahArtikel(id, sesi.admin ? data : { ...data, artikel_status: 'pending' }))) throw new Error('Perubahan gagal disimpan. Coba lagi.');
    router.push(`/dasbor/artikel/${id}`);
  };

  return <FormArtikel judulHalaman="Ubah artikel" artikel={artikel} labelSimpan={sesi.admin ? 'Simpan Perubahan' : 'Kirim Ulang untuk Ditinjau'} onSimpan={simpan} />;
}
