'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import { pesanError } from '@/lib/pesan';
import AuthLayout from '@/components/AuthLayout';
import Kolom from '@/components/Kolom';

export default function ResetPassword() {
  const [sesi, setSesi] = useState(null);
  const [password, setPassword] = useState('');
  const [ulangi, setUlangi] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [berhasil, setBerhasil] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSesi(Boolean(data.session)));
  }, []);

  const simpan = async (e) => {
    e.preventDefault();
    if (password !== ulangi) {
      setError('Kedua kata sandi tidak sama.');
      return;
    }
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) setError(pesanError(error));
    else setBerhasil(true);
  };

  if (berhasil) {
    return (
      <AuthLayout judul="Kata sandi berhasil diubah" keterangan="Gunakan kata sandi baru saat masuk berikutnya.">
        <Link href="/artikel" className="tombol-utama w-full">Buka Dasbor</Link>
      </AuthLayout>
    );
  }

  if (sesi === false) {
    return (
      <AuthLayout judul="Tautan tidak berlaku" keterangan="Tautan sudah kedaluwarsa atau pernah dipakai.">
        <Link href="/forgot-password" className="tombol-utama w-full">Minta Tautan Baru</Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout judul="Ubah kata sandi" keterangan="Buat kata sandi baru untuk akun Anda." error={error}>
      <form onSubmit={simpan} className="space-y-5">
        <Kolom id="password" label="Kata sandi baru" type="password" autoComplete="new-password" minLength={8} bantuan="Minimal 8 karakter." value={password} onChange={setPassword} />
        <Kolom id="ulangi" label="Ulangi kata sandi baru" type="password" autoComplete="new-password" value={ulangi} onChange={setUlangi} />
        <button type="submit" disabled={loading || !sesi} className="tombol-utama w-full">{loading ? 'Menyimpan...' : 'Simpan Kata Sandi'}</button>
      </form>
    </AuthLayout>
  );
}
