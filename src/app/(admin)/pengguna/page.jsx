'use client';

import { useEffect, useState } from 'react';
import supabase from '@/lib/supabase';
import { useSesi } from '@/components/AdminShell';
import { Galat, JudulHalaman, Memuat } from '@/components/Kabar';
import PenggunaTabel from '@/components/penggunatabel';

export default function PenggunaPage() {
  const { admin } = useSesi();
  const [pengguna, setPengguna] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!admin) return;
    supabase
      .from('profiles')
      .select('email, username')
      .order('username')
      .then(({ data, error }) => (error ? setError('Data pengguna gagal dimuat. Muat ulang halaman untuk mencoba lagi.') : setPengguna(data)));
  }, [admin]);

  return (
    <>
      <JudulHalaman judul="Pengguna" keterangan="Akun yang terdaftar di SecuralID." />
      {!admin ? <Galat teks="Halaman ini hanya untuk admin." /> : error ? <Galat teks={error} /> : pengguna ? <PenggunaTabel data={pengguna} kosong="Belum ada pengguna terdaftar." /> : <Memuat />}
    </>
  );
}
