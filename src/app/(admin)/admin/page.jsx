'use client';

import { useSesi } from '@/components/AdminShell';
import AdminTabel from '@/components/admintabel';
import { Galat } from '@/components/Kabar';

export default function AdminPage() {
  const { admin } = useSesi();
  return admin ? <AdminTabel /> : <Galat teks="Halaman ini hanya untuk admin." />;
}
