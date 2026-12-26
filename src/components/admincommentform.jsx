'use client';

import { useState } from 'react';
import Dialog from './Dialog';
import { Galat } from './Kabar';

export default function AdminCommentForm({ onBatal, onTolak }) {
  const [alasan, setAlasan] = useState('');
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);

  const kirim = async (e) => {
    e.preventDefault();
    if (!alasan.trim()) return;
    setProses(true);
    setGagal(false);
    if (!(await onTolak(alasan.trim()))) {
      setGagal(true);
      setProses(false);
    }
  };

  return (
    <Dialog judul="Tolak artikel" onTutup={onBatal}>
      <form onSubmit={kirim} className="space-y-4">
        <div>
          <label htmlFor="alasan" className="mb-1.5 block font-medium text-slate-900">Alasan penolakan</label>
          <textarea id="alasan" required rows={4} value={alasan} onChange={(e) => setAlasan(e.target.value)} placeholder="Tuliskan bagian yang perlu diperbaiki penulis" className="isian" />
        </div>
        {gagal && <Galat teks="Artikel gagal ditolak. Coba lagi." />}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onBatal} className="tombol-garis">Batal</button>
          <button type="submit" disabled={proses} className="tombol bg-red-700 text-white hover:bg-red-800">{proses ? 'Menyimpan...' : 'Tolak Artikel'}</button>
        </div>
      </form>
    </Dialog>
  );
}
