'use client';

import { useRef, useState } from 'react';
import { UserRound } from 'lucide-react';
import Telepon from './Telepon';

const TANDA = [
  { judul: 'Mendesak Anda', isi: 'Batas waktu dibuat supaya Anda tidak sempat memeriksa.', x: 6, y: -24 },
  { judul: 'Tautan yang asing', isi: 'Alamatnya bukan milik perusahaan pengiriman.', x: 4, y: 20 },
  { judul: 'Meminta kode OTP', isi: 'Petugas resmi tidak pernah meminta kode ini.', x: 10, y: -14 },
];
const batas = (nilai, maks) => Math.max(-maks, Math.min(maks, nilai));

export default function PesanTiga() {
  const [n, setN] = useState(0);
  const [sudut, setSudut] = useState({ x: TANDA[0].x, y: TANDA[0].y });
  const [ditarik, setDitarik] = useState(false);
  const awal = useRef(null);

  const pilih = (i) => {
    setN(i);
    setSudut({ x: TANDA[i].x, y: TANDA[i].y });
  };
  const tekan = (e) => {
    if (e.target.closest('button')) return;
    awal.current = { px: e.clientX, py: e.clientY, ...sudut };
    setDitarik(true);
  };
  const geser = (e) => {
    const a = awal.current;
    if (a) setSudut({ y: batas(a.y + (e.clientX - a.px) * 0.35, 55), x: batas(a.x - (e.clientY - a.py) * 0.2, 22) });
  };
  const lepas = () => {
    awal.current = null;
    setDitarik(false);
  };
  const tanda = (i, teks) => (
    <button type="button" className={`tanda3 ${i === n ? 'pilih' : ''}`} aria-pressed={i === n} onClick={() => pilih(i)}>{teks}</button>
  );

  return (
    <div>
      <div className="dunia" onPointerDown={tekan} onPointerMove={geser} onPointerUp={lepas} onPointerLeave={lepas} onPointerCancel={lepas}>
        <div className="putar" style={{ transform: `rotateX(${sudut.x}deg) rotateY(${sudut.y}deg)`, transition: ditarik ? 'none' : 'transform .7s cubic-bezier(.2,.8,.2,1)' }}>
          <Telepon>
            <div className="kepala3">
              <span className="muka"><UserRound size={20} aria-hidden="true" /></span>
              <span><strong>Nomor tidak dikenal</strong><small>Contoh pesan</small></span>
            </div>
            <p className="gelembung">
              Paket Anda tertahan di gudang. {tanda(0, 'Bayar dalam 2 jam')} atau paket dikembalikan. Buka {tanda(1, 'cek-paket.contoh')} lalu {tanda(2, 'masukkan kode OTP')} Anda.
            </p>
          </Telepon>
        </div>
        <div className="kartu3">
          <div aria-live="polite"><strong>{TANDA[n].judul}</strong><span>{TANDA[n].isi}</span></div>
          <button type="button" className="t t2" onClick={() => pilih((n + 1) % TANDA.length)}>Tanda Berikutnya</button>
        </div>
      </div>
      <p className="kecil mt-3 text-center">Ketuk bagian kuning, atau geser teleponnya.</p>
    </div>
  );
}
