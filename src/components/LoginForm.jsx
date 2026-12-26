'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import supabase, { ambilPeran } from '@/lib/supabase';
import { pesanError } from '@/lib/pesan';
import AuthLayout from './AuthLayout';
import Kolom from './Kolom';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const masuk = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(pesanError(error));
      setLoading(false);
      return;
    }
    await supabase
      .from('profiles')
      .update({ last_login: new Date().toISOString(), is_online: true })
      .eq('id', data.user.id);
    const peran = await ambilPeran();
    router.push(peran === 'penulis' ? '/artikel' : '/overview');
  };

  return (
    <AuthLayout judul="Masuk" keterangan="Gunakan email dan kata sandi akun SecuralID Anda." error={error}>
      <form onSubmit={masuk} className="space-y-5">
        <Kolom id="email" label="Email" type="email" autoComplete="email" placeholder="nama@email.com" value={email} onChange={setEmail} />
        <Kolom id="password" label="Kata sandi" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
        <Link href="/forgot-password" className="inline-flex min-h-[44px] items-center font-medium text-blue-700 hover:underline">Lupa kata sandi?</Link>
        <button type="submit" disabled={loading} className="tombol-utama w-full">{loading ? 'Memproses...' : 'Masuk'}</button>
      </form>
      <p className="mt-6">
        Belum punya akun?{' '}
        <Link href="/sign-up" className="inline-flex min-h-[44px] items-center font-medium text-blue-700 hover:underline">Daftar</Link>
      </p>
    </AuthLayout>
  );
}
