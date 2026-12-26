'use client';

import { useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import { pesanError } from '@/lib/pesan';
import AuthLayout from '@/components/AuthLayout';
import Kolom from '@/components/Kolom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [terkirim, setTerkirim] = useState(false);

  const kirim = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) setError(pesanError(error));
    else setTerkirim(true);
  };

  const kembali = (
    <Link href="/login" className="mt-4 inline-flex min-h-[44px] items-center font-medium text-blue-700 hover:underline">Kembali ke halaman Masuk</Link>
  );

  if (terkirim) {
    return (
      <AuthLayout judul="Periksa email Anda" keterangan={`Jika ${email} terdaftar, tautan untuk mengubah kata sandi sudah kami kirim.`}>
        {kembali}
      </AuthLayout>
    );
  }

  return (
    <AuthLayout judul="Lupa kata sandi" keterangan="Masukkan email Anda. Kami akan mengirim tautan untuk membuat kata sandi baru." error={error}>
      <form onSubmit={kirim} className="space-y-5">
        <Kolom id="email" label="Email" type="email" autoComplete="email" placeholder="nama@email.com" value={email} onChange={setEmail} />
        <button type="submit" disabled={loading} className="tombol-utama w-full">{loading ? 'Mengirim...' : 'Kirim Tautan'}</button>
      </form>
      {kembali}
    </AuthLayout>
  );
}
