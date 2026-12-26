'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSesi } from '@/components/AdminShell';
import { Galat, Memuat } from '@/components/Kabar';
import Kembalikan from '@/components/Kembalikan';
import Tumpukan from '@/components/Tumpukan';
import { cuplikan, lamaMenunggu, STATUS_TERBIT, tanggal, TOPIK } from '@/lib/artikel';
import { ubahArtikel } from '@/lib/ubahArtikel';
import useDaftar from '@/lib/useDaftar';

const MINGGU = 7 * 86400000;
const tertua = (a, b) => new Date(a.created_at) - new Date(b.created_at);

function MejaTinjau({ artikel, setArtikel }) {
  // Antrean dikunci saat halaman dibuka supaya kartu yang sudah diputuskan bisa ditarik kembali.
  const [antrean] = useState(() => artikel.filter((a) => ['pending', 'reviewed'].includes(a.artikel_status)).sort(tertua));
  const [putusan, setPutusan] = useState([]);
  const [menolak, setMenolak] = useState(false);
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);
  const n = putusan.length;
  const kini = antrean[n];
  const sisa = antrean.length - n;

  const simpan = async (a, perubahan) => {
    setProses(true);
    const baru = await ubahArtikel(a.idartikel, perubahan);
    setProses(false);
    setGagal(!baru);
    if (baru) setArtikel((semua) => semua.map((x) => (x.idartikel === baru.idartikel ? baru : x)));
    return Boolean(baru);
  };
  const putuskan = async (status, catatan) => {
    const berhasil = await simpan(kini, { artikel_status: status, admin_comment: catatan });
    if (berhasil) {
      setPutusan([...putusan, status]);
      setMenolak(false);
    }
    return berhasil;
  };
  const urungkan = async () => {
    const lama = antrean[n - 1];
    if (await simpan(lama, { artikel_status: lama.artikel_status, admin_comment: lama.admin_comment })) setPutusan(putusan.slice(0, -1));
  };

  const kabar = !n
    ? sisa ? 'Dimulai dari yang paling lama menunggu.' : 'Artikel baru dari penulis akan muncul di sini.'
    : putusan[n - 1] === 'published' ? 'Artikel tadi disetujui dan sudah terbit.' : 'Artikel tadi dikembalikan ke penulisnya.';

  return (
    <section className="meja">
      <h1>{sisa ? `${sisa} artikel di meja Anda` : 'Meja Anda bersih'}</h1>
      <p aria-live="polite">{kabar}</p>
      <div className="kertas3">
        {antrean.map((a, i) => {
          const d = i - n;
          if (d < -1 || d > 2) return null;
          const keluar = putusan[i] === 'published' ? 'translate3d(115%, -40px, 120px) rotateZ(12deg)' : 'translate3d(-115%, 40px, 120px) rotateZ(-12deg)';
          return (
            <article
              key={a.idartikel}
              className="kertas"
              aria-hidden={d !== 0}
              style={{
                transform: d < 0 ? keluar : `translate3d(${d * 14}px, ${-d * 22}px, ${-d * 70}px) rotateZ(${[0, 2.2, -2][d]}deg)`,
                opacity: d < 0 ? 0 : 1,
                visibility: d < 0 ? 'hidden' : 'visible',
                zIndex: 10 - d,
              }}
            >
              <p className="atas3"><span className="topik">{a.kategori || 'Tanpa topik'}</span><span>Masuk {lamaMenunggu(a.created_at)}{lamaMenunggu(a.created_at) !== 'hari ini' && ' lalu'}</span></p>
              <h2 className="line-clamp-3 break-words">{a.titleartikel}</h2>
              <p className="line-clamp-4 break-words">{cuplikan(a.kontenartikel, 150)}</p>
              <p className="kecil break-words">oleh {a.penulisartikel || 'penulis tidak tercatat'}</p>
            </article>
          );
        })}
        {!sisa && (
          <div className="bersih">
            <p>Tidak ada yang perlu ditinjau.</p>
            <Link className="t t2" href="/dasbor/artikel">Lihat Semua Artikel</Link>
          </div>
        )}
      </div>
      {gagal && <div className="mb-3"><Galat teks="Keputusan gagal disimpan. Coba lagi." /></div>}
      <div className="tmb">
        {kini && (
          <>
            <button type="button" className="t t3" disabled={proses} onClick={() => setMenolak(true)}>Kembalikan</button>
            <Link className="t t2" href={`/dasbor/artikel/${kini.idartikel}`}>Baca Lengkap</Link>
            <button type="button" className="t t1" disabled={proses} onClick={() => putuskan('published', null)}>Setujui</button>
          </>
        )}
        {n > 0 && <button type="button" className="t urg" disabled={proses} onClick={urungkan}>Urungkan</button>}
      </div>
      {menolak && <Kembalikan judul={kini.titleartikel} onBatal={() => setMenolak(false)} onKirim={(alasan) => putuskan('rejected', alasan)} />}
    </section>
  );
}

function MejaPenulis({ artikel }) {
  const balik = artikel.filter((a) => a.artikel_status === 'rejected').length;
  const tunggu = artikel.filter((a) => ['pending', 'reviewed'].includes(a.artikel_status)).length;
  return (
    <section className="meja">
      <h1>{balik ? `${balik} artikel perlu Anda perbaiki` : 'Apa yang ingin Anda ceritakan?'}</h1>
      <p>{tunggu ? `${tunggu} artikel sedang menunggu ditinjau admin.` : 'Tulisan Anda terbit setelah disetujui admin.'}</p>
      <div className="kertas3">
        <article className="kertas">
          <h2>Mulai dari satu kejadian</h2>
          <p>Ceritakan apa yang terjadi, tanda yang seharusnya terlihat, lalu cara menghindarinya. Tiga bagian itu sudah cukup untuk satu artikel.</p>
        </article>
      </div>
      <div className="tmb"><Link className="t t2" href="/dasbor/artikel">Artikel Saya</Link><Link className="t t1" href="/dasbor/tulis">Tulis Artikel</Link></div>
    </section>
  );
}

function Topik({ terbit }) {
  const jumlah = TOPIK.map((t) => {
    const isi = terbit.filter((a) => a.kategori === t.nama);
    return { ...t, n: isi.length, akhir: isi[0]?.created_at };
  });
  const [pilih, setPilih] = useState(() => jumlah.reduce((a, b) => (b.n < a.n ? b : a)).nama);
  const t = jumlah.find((x) => x.nama === pilih);
  return (
    <section className="topik3">
      <h2>Topik mana yang masih sedikit?</h2>
      <p>Satu lembar berarti satu artikel terbit.</p>
      <div className="menara">
        {jumlah.map((x) => (
          <button key={x.nama} type="button" className={x.nama === pilih ? 'pilih' : ''} aria-pressed={x.nama === pilih} onClick={() => setPilih(x.nama)}>
            <Tumpukan jumlah={x.n} /><b>{x.n}</b><span>{x.nama}</span>
          </button>
        ))}
      </div>
      <div className="saran">
        <div aria-live="polite"><strong>{t.nama} punya {t.n} artikel</strong><p>{t.akhir ? `Terakhir terbit ${tanggal(t.akhir)}.` : 'Belum ada yang terbit.'}</p></div>
        <Link className="t t2" href={`/dasbor/tulis?topik=${encodeURIComponent(t.nama)}`}>Tulis Topik Ini</Link>
      </div>
    </section>
  );
}

function Irama({ terbit }) {
  const [kini] = useState(() => Date.now());
  const minggu = Array.from({ length: 12 }, (_, i) => terbit.filter((a) => Math.floor((kini - new Date(a.created_at)) / MINGGU) === 11 - i).length);
  const maks = Math.max(2, ...minggu);
  return (
    <section className="irama">
      <h2>Seberapa sering artikel terbit?</h2>
      <p>Jumlah artikel per minggu, 12 minggu terakhir.</p>
      <ol>
        {minggu.map((n, i) => (
          <li key={i}><span aria-hidden="true">{n > 0 && <i style={{ height: `${(n / maks) * 100}%`, minHeight: 6 }} />}</span><small className="kecil">{n}<span className="sr-only"> artikel</span></small></li>
        ))}
      </ol>
      <p className="ujg"><span>{tanggal(kini - 12 * MINGGU).replace(/ \d+$/, '')}</span><span>Minggu ini</span></p>
    </section>
  );
}

export default function MejaPage() {
  const sesi = useSesi();
  const { artikel, setArtikel, error } = useDaftar(sesi);
  if (error) return <Galat teks={error} />;
  if (!artikel) return <Memuat teks="Memuat artikel..." />;

  const terbit = artikel.filter((a) => STATUS_TERBIT.includes(a.artikel_status));
  const balik = artikel.filter((a) => a.artikel_status === 'rejected');

  return (
    <div className="petak">
      {sesi.admin ? <MejaTinjau artikel={artikel} setArtikel={setArtikel} /> : <MejaPenulis artikel={artikel} />}
      <Topik terbit={terbit} />
      <section className="balik3">
        <h2>{sesi.admin ? 'Menunggu perbaikan penulis' : 'Catatan dari admin'}</h2>
        {balik.length ? (
          <ul>
            {balik.slice(0, 3).map((a) => (
              <li key={a.idartikel}>
                <div className="min-w-0"><Link href={`/dasbor/artikel/${a.idartikel}`} className="break-words">{a.titleartikel}</Link><p className="line-clamp-2 break-words">{a.admin_comment || 'Tanpa catatan.'}</p></div>
                <span>{lamaMenunggu(a.update_at || a.created_at)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-3">Tidak ada artikel yang dikembalikan.</p>}
        {balik.length > 3 && <Link href="/dasbor/artikel" className="mt-2 inline-flex min-h-[44px] items-center font-semibold">Lihat {balik.length - 3} lainnya</Link>}
      </section>
      <Irama terbit={terbit} />
    </div>
  );
}
