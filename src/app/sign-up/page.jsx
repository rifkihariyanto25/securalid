'use client';

import { useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import { pesanError } from '@/lib/pesan';
import AuthLayout from '@/components/AuthLayout';
import Kolom from '@/components/Kolom';

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ulangi, setUlangi] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [berhasil, setBerhasil] = useState(null);

  const daftar = async (e) => {
    e.preventDefault();
    if (password !== ulangi) {
      setError('Kedua kata sandi tidak sama.');
      return;
    }
    setLoading(true);
    setError(null);
    // Profil dibuat otomatis oleh pemicu di database.
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    });
    setLoading(false);
    if (error) setError(pesanError(error));
    else setBerhasil(data.session ? 'masuk' : 'konfirmasi');
  };

  if (berhasil) {
    return (
      <AuthLayout
        judul="Akun berhasil dibuat"
        keterangan={
          berhasil === 'masuk'
            ? 'Anda sudah bisa menulis artikel.'
            : `Buka email ${email} dan klik tautan konfirmasi sebelum masuk.`
        }
      >
        <Link href={berhasil === 'masuk' ? '/artikel' : '/login'} className="tombol-utama w-full">
          {berhasil === 'masuk' ? 'Buka Dasbor' : 'Ke halaman Masuk'}
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout judul="Daftar" keterangan="Buat akun untuk mulai menulis artikel." error={error}>
      <form onSubmit={daftar} className="space-y-5">
        <Kolom id="username" label="Nama pengguna" autoComplete="username" value={username} onChange={setUsername} />
        <Kolom id="email" label="Email" type="email" autoComplete="email" placeholder="nama@email.com" value={email} onChange={setEmail} />
        <Kolom id="password" label="Kata sandi" type="password" autoComplete="new-password" minLength={8} bantuan="Minimal 8 karakter." value={password} onChange={setPassword} />
        <Kolom id="ulangi" label="Ulangi kata sandi" type="password" autoComplete="new-password" value={ulangi} onChange={setUlangi} />
        <button type="submit" disabled={loading} className="tombol-utama w-full">{loading ? 'Membuat akun...' : 'Daftar'}</button>
      </form>
      <p className="mt-6">
        Sudah punya akun?{' '}
        <Link href="/login" className="inline-flex min-h-[44px] items-center font-medium text-blue-700 hover:underline">Masuk</Link>
      </p>
    </AuthLayout>
  );
}
