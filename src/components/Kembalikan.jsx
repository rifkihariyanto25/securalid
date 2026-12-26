'use client';

import { useState } from 'react';
import Dialog from './Dialog';
import { Galat } from './Kabar';

export default function Kembalikan({ judul, onBatal, onKirim }) {
  const [alasan, setAlasan] = useState('');
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);

  const kirim = async (e) => {
    e.preventDefault();
    if (!alasan.trim()) return;
    setProses(true);
    setGagal(false);
    if (!(await onKirim(alasan.trim()))) {
      setGagal(true);
      setProses(false);
    }
  };

  return (
    <Dialog judul="Kembalikan ke penulis" onTutup={onBatal}>
      <form onSubmit={kirim} className="flex flex-col gap-4">
        <div className="f">
          <label htmlFor="alasan">Yang perlu diperbaiki dari “{judul}”</label>
          <textarea id="alasan" required rows={4} value={alasan} onChange={(e) => setAlasan(e.target.value)} placeholder="Misalnya: sebutkan sumber angka di paragraf kedua" />
          <small>Penulis melihat catatan ini di dasbornya.</small>
        </div>
        {gagal && <Galat teks="Artikel gagal dikembalikan. Coba lagi." />}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onBatal} className="t t2">Batal</button>
          <button type="submit" disabled={proses} className="t t5">{proses ? 'Menyimpan...' : 'Kembalikan'}</button>
        </div>
      </form>
    </Dialog>
  );
}
