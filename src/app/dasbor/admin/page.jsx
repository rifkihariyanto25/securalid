'use client';

import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useSesi } from '@/components/AdminShell';
import { Galat, Memuat } from '@/components/Kabar';
import Kolom from '@/components/Kolom';
import TabOrang from '@/components/TabOrang';
import supabase from '@/lib/supabase';

const HAK = [
  ['Meninjau dan menerbitkan artikel', true],
  ['Mengubah isi artikel penulis', true],
  ['Melihat daftar penulis', true],
  ['Menambah, mengganti peran, dan mencabut admin', false],
];

export default function AdminPage() {
  const { admin, superAdmin, email: emailSaya } = useSesi();
  const [admins, setAdmins] = useState(null);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(null);
  const [proses, setProses] = useState(false);

  const muat = useCallback(async () => {
    const { data, error } = await supabase.from('admin').select('id, username, email, is_super_admin').order('username');
    if (error) setError('Data admin gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
    else setAdmins(data);
  }, []);
  useEffect(() => { if (admin) muat(); }, [admin, muat]);

  const jalankan = async (kueri, pesan) => {
    setProses(true);
    const { data, error } = await kueri;
    setProses(false);
    if (error || !data?.length) {
      setError(pesan);
      return false;
    }
    setError(null);
    await muat();
    return true;
  };
  const tambah = async (e) => {
    e.preventDefault();
    const baru = { username: form.username.trim(), email: form.email.trim().toLowerCase() };
    if (await jalankan(supabase.from('admin').insert([baru]).select('id'), 'Admin gagal ditambahkan. Periksa emailnya, lalu coba lagi.')) setForm(null);
  };
  const gantiPeran = (a, nilai) => {
    if (nilai && !window.confirm(`Jadikan ${a.email} super admin? Ia bisa menambah dan mencabut admin lain, termasuk Anda.`)) return;
    jalankan(supabase.from('admin').update({ is_super_admin: nilai }).eq('id', a.id).select('id'), 'Peran gagal diubah. Coba lagi.');
  };
  const cabut = (a) => {
    if (!window.confirm(`Cabut hak admin ${a.email}? Akunnya tetap ada sebagai penulis.`)) return;
    jalankan(supabase.from('admin').delete().eq('id', a.id).select('id'), 'Hak admin gagal dicabut. Coba lagi.');
  };

  if (!admin) return <Galat teks="Halaman ini hanya untuk admin." />;

  return (
    <>
      <div className="jd3">
        <h1>Orang</h1>
        <TabOrang kini="Admin" />
        {superAdmin && <button type="button" className="t t1" aria-expanded={Boolean(form)} onClick={() => setForm(form ? null : { username: '', email: '' })}>{form ? 'Tutup' : 'Tambah Admin'}</button>}
      </div>
      {error && <div className="mb-4"><Galat teks={error} /></div>}
      {form && (
        <form onSubmit={tambah} className="undang lg:!items-start">
          <Kolom id="username" label="Nama" value={form.username} onChange={(username) => setForm({ ...form, username })} />
          <Kolom id="email" label="Email" type="email" bantuan="Sama dengan email akun yang sudah terdaftar di SecuralID." value={form.email} onChange={(email) => setForm({ ...form, email })} />
          <button type="submit" disabled={proses} className="t t1 lg:mt-[34px]">Jadikan Admin</button>
        </form>
      )}
      <div className="dua">
        {!admins ? !error && <Memuat teks="Memuat admin..." /> : (
          <ul className="adm">
            {admins.map((a) => {
              const saya = a.email.toLowerCase() === emailSaya.toLowerCase();
              return (
                <li key={a.id}>
                  <div className="nm"><strong>{a.username}</strong><small className="break-words">{a.email}</small></div>
                  {superAdmin && !saya ? (
                    <div className="keping" role="group" aria-label={`Peran ${a.username}`}>
                      {[['Admin', false], ['Super admin', true]].map(([label, nilai]) => {
                        const aktif = Boolean(a.is_super_admin) === nilai;
                        return <button key={label} type="button" disabled={proses} aria-pressed={aktif} className={aktif ? 'aktif' : ''} onClick={() => !aktif && gantiPeran(a, nilai)}>{label}</button>;
                      })}
                      <button type="button" disabled={proses} aria-label={`Cabut hak admin ${a.username}`} className="!border-[#B91C1C] !text-[#B91C1C]" onClick={() => cabut(a)}>Cabut</button>
                    </div>
                  ) : <span className={`st ${a.is_super_admin ? 'b' : 'a'}`}>{a.is_super_admin ? 'Super admin' : 'Admin'}</span>}
                  {saya && <p className="kecil">Ini akun Anda. Peran sendiri tidak bisa diubah.</p>}
                </li>
              );
            })}
          </ul>
        )}
        <section className="rinci">
          <h2>Siapa boleh apa?</h2>
          <table>
            <thead><tr><th scope="col">Pekerjaan</th><th scope="col">Admin</th><th scope="col">Super admin</th></tr></thead>
            <tbody>
              {HAK.map(([nama, biasa]) => (
                <tr key={nama}><th scope="row">{nama}</th>{[biasa, true].map((ya, i) => <td key={i}>{ya ? <><Check size={20} className="ik" aria-hidden="true" /><span className="sr-only">Boleh</span></> : 'Tidak'}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
