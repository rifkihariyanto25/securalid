'use client';

import { useState } from 'react';

const PESAN = [
  { dari: 'Nomor tidak dikenal', teks: 'Selamat! Nomor Anda menang Rp50 juta. Kirim biaya administrasi Rp500 ribu untuk mencairkan hadiah.', asli: false, alasan: 'Hadiah asli tidak meminta Anda membayar lebih dulu.' },
  { dari: 'Layanan yang sedang Anda buka', teks: 'Kode OTP Anda 481205. Jangan berikan kode ini kepada siapa pun, termasuk petugas.', asli: true, alasan: 'Wajar kalau Anda sendiri baru meminta kodenya. Kalau tidak, ada orang lain yang mencoba masuk ke akun Anda.' },
  { dari: 'Kurir', teks: 'Permisi, foto paketnya ada di berkas ini ya: Foto-Paket.apk', asli: false, alasan: 'Berkas berakhiran APK adalah aplikasi, bukan foto. Jangan dibuka.' },
  { dari: 'Toko tempat Anda belanja', teks: 'Pesanan Anda sudah dikirim. Lihat nomor resinya di aplikasi, menu Pesanan Saya.', asli: true, alasan: 'Tidak ada tautan dan tidak ada permintaan. Anda diarahkan memeriksa di aplikasi sendiri.' },
];

export default function Latihan() {
  const [i, setI] = useState(0);
  const [tebakan, setTebakan] = useState(null);
  const [benar, setBenar] = useState(0);
  const selesai = i >= PESAN.length;
  const sudah = tebakan !== null;

  const tebak = (asli) => {
    setTebakan(asli);
    if (PESAN[i].asli === asli) setBenar(benar + 1);
  };
  const lanjut = () => {
    setTebakan(null);
    if (selesai) {
      setI(0);
      setBenar(0);
    } else setI(i + 1);
  };

  const kabar = selesai
    ? `Selesai. Tebakan Anda benar ${benar} dari ${PESAN.length}.`
    : !sudah ? `Pesan ${i + 1} dari ${PESAN.length}`
      : `${tebakan === PESAN[i].asli ? 'Benar.' : 'Belum tepat.'} ${PESAN[i].alasan}`;

  return (
    <div>
      <div className="tumpuk">
        {PESAN.map((p, j) => {
          const d = j - i;
          const lewat = d < 0;
          const balik = d === 0 && sudah;
          return (
            <div
              key={p.dari}
              className="kartu"
              aria-hidden={d !== 0}
              style={{
                transform: lewat ? 'translate3d(-120%, 30px, 80px) rotateZ(-14deg)' : `translate3d(0, ${-d * 20}px, ${-d * 60}px) rotateY(${balik ? 180 : 0}deg)`,
                opacity: lewat ? 0 : 1,
                visibility: lewat ? 'hidden' : 'visible',
                zIndex: PESAN.length - d,
              }}
            >
              <div className="sisi3" aria-hidden={balik}><span className="kecil">{p.dari}</span><p>{p.teks}</p></div>
              <div className="sisi3 blk" aria-hidden={!balik}><strong>{p.asli ? 'Asli' : 'Penipuan'}</strong><p>{p.alasan}</p></div>
            </div>
          );
        })}
      </div>
      <div className="aksi3">
        <p aria-live="polite">{kabar}</p>
        {selesai || sudah ? (
          <button type="button" className="t t1" onClick={lanjut}>{selesai ? 'Ulangi' : i === PESAN.length - 1 ? 'Lihat Hasil' : 'Pesan Berikutnya'}</button>
        ) : (
          <>
            <button type="button" className="t t2" onClick={() => tebak(true)}>Asli</button>
            <button type="button" className="t t1" onClick={() => tebak(false)}>Penipuan</button>
          </>
        )}
      </div>
    </div>
  );
}
