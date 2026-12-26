'use client';

import { useState } from 'react';
import Link from 'next/link';

const SOAL = [
  { teks: 'Pengirimnya tidak Anda kenal, atau mengaku dari bank dan instansi?' },
  { teks: 'Pesannya mendesak Anda bertindak cepat?' },
  { teks: 'Ada tautan atau berkas yang diminta untuk dibuka?' },
  { teks: 'Anda diminta mengirim kode OTP, PIN, atau kata sandi?', berat: true },
  { teks: 'Anda diminta mentransfer uang lebih dulu?', berat: true },
];

const nilai = (jawaban) => {
  const ya = jawaban.filter((j) => j === true).length;
  if (ya >= 3 || SOAL.some((s, i) => s.berat && jawaban[i])) {
    return ['Kemungkinan besar penipuan', 'Jangan membalas, jangan membuka tautan, dan jangan mengirim apa pun. Blokir nomornya.'];
  }
  if (ya) return [`${ya} tanda bahaya`, 'Jangan bertindak dulu. Hubungi pihak yang disebut lewat nomor di situs resminya.'];
  if (jawaban.every((j) => j === false)) return ['Belum ada tanda bahaya', 'Tetap berhati-hati. Hasil ini bukan jaminan bahwa pesannya aman.'];
  return ['Belum ada jawaban berisiko', 'Hasilnya berubah di sini setiap kali Anda menjawab.'];
};

const WARNA = { true: ['#FFE45C', '#C99A06'], false: ['#2563EB', '#1E3F94'], null: ['#fff', '#B6C6E2'] };

export default function CekPesan() {
  const [jawaban, setJawaban] = useState(SOAL.map(() => null));
  const [judul, isi] = nilai(jawaban);
  const jawab = (i, ya) => setJawaban(jawaban.map((j, k) => (k === i ? ya : j)));

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[1fr_360px] lg:gap-16">
      <ul>
        {SOAL.map(({ teks }, i) => (
          <li key={teks} className="flex flex-col justify-between gap-x-8 gap-y-3.5 border-t border-[#D5DEEC] py-[22px] lg:flex-row lg:items-center">
            <strong id={`soal-${i}`} className="text-lg font-semibold leading-snug">{teks}</strong>
            <span className="keping flex-none" role="group" aria-labelledby={`soal-${i}`}>
              {[['Ya', true], ['Tidak', false]].map(([label, ya]) => (
                <button key={label} type="button" aria-pressed={jawaban[i] === ya} onClick={() => jawab(i, ya)} className={`min-w-[84px] flex-1 ${jawaban[i] === ya ? 'aktif' : ''}`}>{label}</button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <section className="panggung lg:sticky lg:top-24" aria-label="Hasil">
        <div className="lapis5" aria-hidden="true">
          {jawaban.map((j, i) => (
            <i key={i} style={{ transform: `translateY(${-i * 24 - (j ? 8 : 0)}px) rotateX(58deg) rotateZ(45deg)`, background: WARNA[j][0], boxShadow: `7px 7px 0 ${WARNA[j][1]}` }} />
          ))}
        </div>
        <div aria-live="polite">
          <h2 className="!text-[26px]">{judul}</h2>
          <p className="mb-[22px] mt-3">{isi}</p>
        </div>
        <Link href="/bantuan" className="t t5 penuh">Saya Sudah Terlanjur</Link>
        <Link href="/topik/penipuan" className="t t2 penuh mt-2.5">Baca Modus Terbaru</Link>
      </section>
    </div>
  );
}
