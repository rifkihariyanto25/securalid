'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import supabase from '@/lib/supabase';
import { useSesi } from './AdminShell';
import Dialog from './Dialog';
import { Galat, JudulHalaman, Memuat } from './Kabar';
import Kolom from './Kolom';
import PenggunaTabel from './penggunatabel';

const AKSI = 'flex h-11 w-11 items-center justify-center rounded-lg hover:bg-slate-100';

export default function AdminTabel() {
  const { email: emailSaya, superAdmin } = useSesi();
  const [admins, setAdmins] = useState(null);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(null);
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);

  const muat = useCallback(async () => {
    const { data, error } = await supabase.from('admin').select('id, username, email, is_super_admin').order('username');
    if (error) setError('Data admin gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
    else setAdmins(data);
  }, []);

  useEffect(() => { muat(); }, [muat]);

  const buka = (data) => {
    setGagal(false);
    setForm(data);
  };

  const simpan = async (e) => {
    e.preventDefault();
    setProses(true);
    setGagal(false);
    const data = { username: form.username.trim(), email: form.email.trim().toLowerCase() };
    const { data: hasil, error } = form.id
      ? await supabase.from('admin').update(data).eq('id', form.id).select('id')
      : await supabase.from('admin').insert([data]).select('id');
    setProses(false);
    if (error || !hasil?.length) {
      setGagal(true);
      return;
    }
    setForm(null);
    muat();
  };

  const hapus = async (admin) => {
    if (!window.confirm(`Cabut hak admin ${admin.email}? Akunnya tetap ada sebagai penulis.`)) return;
    const { data, error } = await supabase.from('admin').delete().eq('id', admin.id).select('id');
    if (error || !data?.length) setError('Hak admin gagal dicabut. Coba lagi.');
    else {
      setError(null);
      muat();
    }
  };

  return (
    <>
      <JudulHalaman judul="Admin" keterangan="Akun yang boleh meninjau dan menerbitkan artikel.">
        {superAdmin && <button type="button" onClick={() => buka({ username: '', email: '' })} className="tombol-utama"><Plus size={18} aria-hidden="true" /> Tambah Admin</button>}
      </JudulHalaman>
      {error && <div className="mb-4"><Galat teks={error} /></div>}
      {!admins ? !error && <Memuat /> : (
        <PenggunaTabel
          data={admins}
          kosong="Belum ada admin."
          aksi={superAdmin && ((admin) => (
            <div className="flex flex-shrink-0">
              <button type="button" onClick={() => buka(admin)} aria-label={`Ubah ${admin.username}`} title="Ubah" className={`${AKSI} text-slate-700`}><Pencil size={20} aria-hidden="true" /></button>
              {admin.email.toLowerCase() !== emailSaya.toLowerCase() && (
                <button type="button" onClick={() => hapus(admin)} aria-label={`Cabut hak admin ${admin.username}`} title="Cabut hak admin" className={`${AKSI} text-red-700`}><Trash2 size={20} aria-hidden="true" /></button>
              )}
            </div>
          ))}
        />
      )}

      {form && (
        <Dialog judul={form.id ? 'Ubah admin' : 'Tambah admin'} onTutup={() => setForm(null)}>
          <form onSubmit={simpan} className="space-y-4">
            <Kolom id="username" label="Nama pengguna" value={form.username} onChange={(username) => setForm({ ...form, username })} />
            <Kolom id="email" label="Email" type="email" bantuan="Harus sama dengan email akun yang sudah mendaftar di SecuralID." value={form.email} onChange={(email) => setForm({ ...form, email })} />
            {gagal && <Galat teks="Data admin gagal disimpan. Coba lagi." />}
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setForm(null)} className="tombol-garis">Batal</button>
              <button type="submit" disabled={proses} className="tombol-utama">{proses ? 'Menyimpan...' : 'Simpan'}</button>
            </div>
          </form>
        </Dialog>
      )}
    </>
  );
}
