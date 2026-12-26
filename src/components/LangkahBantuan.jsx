'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

const LANGKAH = [
  ['Hubungi bank atau dompet digital Anda', 'Minta rekening tujuan diblokir dan transaksi ditahan. Pakai nomor di kartu ATM atau di aplikasi resminya.'],
  ['Simpan semua bukti', 'Tangkapan layar obrolan, bukti transfer, nomor telepon, dan nomor rekening pelaku. Jangan hapus percakapannya.'],
  ['Laporkan ke Indonesia Anti-Scam Centre', 'Isi formulir di iasc.ojk.go.id. Siapkan identitas Anda, kronologi, rekening pelaku, nilai kerugian, dan bukti transaksi.'],
  ['Amankan akun Anda', 'Ganti kata sandi dari perangkat lain, keluarkan semua perangkat yang tidak dikenal, lalu aktifkan verifikasi dua langkah.'],
];
const KUNCI = 'langkah-bantuan';

export default function LangkahBantuan() {
  const [selesai, setSelesai] = useState([]);

  // Tanda centang hanya disimpan di perangkat ini, supaya tidak hilang saat pengunjung berpindah ke aplikasi bank.
  useEffect(() => {
    try {
      const isi = JSON.parse(localStorage.getItem(KUNCI));
      if (Array.isArray(isi)) setSelesai(isi);
    } catch { /* penyimpanan browser dimatikan */ }
  }, []);

  const alihkan = (i) => {
    const baru = selesai.includes(i) ? selesai.filter((x) => x !== i) : [...selesai, i];
    setSelesai(baru);
    try { localStorage.setItem(KUNCI, JSON.stringify(baru)); } catch { /* sama */ }
  };

  return (
    <>
      <div className="maju">
        <p aria-live="polite">
          <strong>{selesai.length === LANGKAH.length ? 'Semua langkah selesai.' : `${selesai.length} dari ${LANGKAH.length} langkah selesai.`}</strong> Tekan nomornya kalau langkah itu sudah selesai.
        </p>
        <div><i style={{ width: `${(selesai.length / LANGKAH.length) * 100}%` }} /></div>
      </div>
      <ol className="langkah">
        {LANGKAH.map(([judul, isi], i) => {
          const ya = selesai.includes(i);
          return (
            <li key={judul}>
              <button type="button" className={`centang flex items-center justify-center ${ya ? 'ya' : ''}`} aria-pressed={ya} aria-label={`${i + 1}. Tandai selesai: ${judul}`} onClick={() => alihkan(i)}>
                {ya ? <Check size={24} strokeWidth={3} aria-hidden="true" /> : i + 1}
              </button>
              <div><h2 className="mb-1.5 !text-xl lg:!text-[23px]">{judul}</h2><p>{isi}</p></div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
