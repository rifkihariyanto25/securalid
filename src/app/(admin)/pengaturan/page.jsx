'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import supabase from '@/lib/supabase';
import { useSesi } from '@/components/AdminShell';
import { JudulHalaman } from '@/components/Kabar';

export default function PengaturanPage() {
  const { admin, superAdmin, email } = useSesi();
  const [username, setUsername] = useState('...');

  useEffect(() => {
    supabase
      .from('profiles')
      .select('username')
      .eq('email', email)
      .maybeSingle()
      .then(({ data }) => setUsername(data?.username || 'Belum diisi'));
  }, [email]);

  return (
    <>
      <JudulHalaman judul="Pengaturan" keterangan="Informasi akun Anda." />
      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <dl className="space-y-5">
          {[['Nama pengguna', username], ['Email', email], ['Peran', superAdmin ? 'Super admin' : admin ? 'Admin' : 'Penulis']].map(([label, nilai]) => (
            <div key={label}>
              <dt className="text-sm">{label}</dt>
              <dd className="mt-0.5 break-words font-medium text-slate-900">{nilai}</dd>
            </div>
          ))}
        </dl>
        <Link href="/reset-password" className="tombol-garis mt-6">Ubah Kata Sandi</Link>
      </div>
    </>
  );
}
