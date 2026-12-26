'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSesi } from '@/components/AdminShell';
import { Galat, Memuat } from '@/components/Kabar';
import Kolom from '@/components/Kolom';
import Logo from '@/components/Logo';
import supabase from '@/lib/supabase';

const DIAM = { x: 6, y: -16 };

export default function AkunPage() {
  const { id, admin, superAdmin, email } = useSesi();
  const [nama, setNama] = useState(null);
  const [tersimpan, setTersimpan] = useState('');
  const [kabar, setKabar] = useState(null);
  const [error, setError] = useState(null);
  const [sudut, setSudut] = useState(DIAM);
  const [balik, setBalik] = useState(false);
  const peran = superAdmin ? 'Super admin' : admin ? 'Admin' : 'Penulis';

  useEffect(() => {
    supabase.from('profiles').select('username').eq('id', id).maybeSingle().then(({ data, error }) => {
      if (error) setError('Data akun gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
      setNama(data?.username || '');
      setTersimpan(data?.username || '');
    });
  }, [id]);

  const miringkan = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setSudut({ y: ((e.clientX - r.left) / r.width - 0.5) * 44, x: -((e.clientY - r.top) / r.height - 0.5) * 26 });
  };
  const simpan = async (e) => {
    e.preventDefault();
    const username = nama.trim();
    const { data, error } = await supabase.from('profiles').update({ username }).eq('id', id).select('username');
    const berhasil = !error && data?.length;
    setError(berhasil ? null : 'Nama gagal disimpan. Coba lagi.');
    setKabar(berhasil ? 'Nama tersimpan.' : null);
    if (berhasil) setTersimpan(username);
  };

  if (nama === null) return <Memuat teks="Memuat akun..." />;

  return (
    <div className="akun3">
      <section className="dunia kt" aria-label="Kartu redaksi" onPointerMove={miringkan} onPointerLeave={() => setSudut(DIAM)}>
        <div className="kpers" style={{ transform: `rotateX(${sudut.x}deg) rotateY(${sudut.y + (balik ? 180 : 0)}deg)` }}>
          <div className="dpn" aria-hidden={balik}><Logo terang /><div><strong className="line-clamp-2 break-words">{tersimpan || 'Tanpa nama'}</strong><span>{peran}</span></div></div>
          <div className="blkg" aria-hidden={!balik}>
            <strong>Kartu redaksi</strong>
            <p>Pemegang kartu ini boleh {superAdmin ? 'meninjau, menerbitkan, dan mengatur admin lain' : admin ? 'meninjau dan menerbitkan artikel' : 'menulis artikel dan memperbaikinya sebelum terbit'}.</p>
          </div>
        </div>
        <button type="button" className="t t2" onClick={() => setBalik(!balik)}>{balik ? 'Lihat Bagian Depan' : 'Balik Kartu'}</button>
      </section>
      <section className="set">
        <h1>Akun Anda</h1>
        {error && <Galat teks={error} />}
        <form onSubmit={simpan} className="flex w-full flex-col items-start gap-5">
          <Kolom id="username" label="Nama pengguna" autoComplete="username" value={nama} onChange={(v) => { setNama(v); setKabar(null); }} />
          <Kolom id="email" label="Email" type="email" readOnly bantuan="Email dipakai untuk masuk dan tidak bisa diubah di sini." value={email} onChange={() => {}} />
          <div className="flex flex-wrap items-center gap-4"><button type="submit" className="t t1" disabled={!nama.trim() || nama.trim() === tersimpan}>Simpan Nama</button><p role="status">{kabar}</p></div>
        </form>
        <h2>Keamanan</h2>
        <p>Pakai kata sandi yang tidak dipakai di situs lain.</p>
        <div className="kirim">
          <Link className="t t2" href="/reset-password">Ubah Kata Sandi</Link>
          <button type="button" className="t t3" onClick={() => supabase.auth.signOut()}>Keluar</button>
        </div>
      </section>
    </div>
  );
}
