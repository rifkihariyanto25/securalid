import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CircleAlert, MessageSquareText } from 'lucide-react';
import GambarArtikel from '@/components/GambarArtikel';
import Halaman from '@/components/Halaman';
import Latihan from '@/components/Latihan';
import Narasi from '@/components/Narasi';
import PesanTiga from '@/components/PesanTiga';
import { ringkas, tanggal } from '@/lib/artikel';
import { daftarArtikel } from '@/lib/artikelServer';

export const revalidate = 300;
export const metadata = { alternates: { canonical: '/' } };

const PINTU = [
  { href: '/cek-pesan', Ikon: MessageSquareText, judul: 'Cek pesan yang mencurigakan', isi: 'Jawab lima pertanyaan untuk tahu tanda bahayanya.' },
  { href: '/bantuan', Ikon: CircleAlert, judul: 'Saya sudah terlanjur tertipu', isi: 'Langkah pertama yang perlu dilakukan sekarang juga.', merah: true },
  { href: '/artikel', Ikon: BookOpen, judul: 'Belajar menjaga akun dan data', isi: 'Artikel singkat yang mencantumkan sumbernya.' },
];

// Data OJK sampai 31 Agustus 2026, dikutip Kayo News. Perbarui angka dan tanggalnya bersamaan.
const MODUS = [['Transaksi belanja', 119494], ['Menyamar lewat telepon', 65914], ['Investasi', 32738], ['Media sosial', 25919]];

export default async function Beranda() {
  const [utama, ...lain] = ((await daftarArtikel({ batas: 4 })) || []).map(ringkas);

  return (
    <Halaman>
      <section className="w grid items-center gap-7 pt-9 lg:grid-cols-[1fr_1.12fr] lg:gap-12 lg:pt-10">
        <div>
          <h1>Kenali tandanya sebelum tertipu</h1>
          <p className="mb-7 mt-5 lg:text-xl">Satu pesan bisa menguras rekening. SecuralID membantu Anda membedakan mana yang asli dan mana yang jebakan.</p>
          <div className="flex flex-col gap-3 lg:flex-row">
            <Link href="/cek-pesan" className="t t1">Cek Pesan Sekarang</Link>
            <Link href="/artikel" className="t t2">Baca Artikel</Link>
          </div>
        </div>
        <PesanTiga />
      </section>

      <section className="w pb-14 pt-14 lg:pb-[88px] lg:pt-[92px]">
        <h2 className="mb-6">Apa yang Anda butuhkan?</h2>
        <div className="pintu">
          {PINTU.map(({ href, Ikon, judul, isi, merah }) => (
            <Link key={href} href={href} className={merah ? 'merah' : undefined}>
              <Ikon aria-hidden="true" />
              <span><h3>{judul}</h3>{isi}</span>
              <ArrowRight className="pan" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="latih">
        <div className="w grid items-center gap-7 py-[52px] lg:grid-cols-[1fr_1.1fr] lg:gap-[72px] lg:py-[88px]">
          <div>
            <h2>Asli atau penipuan?</h2>
            <p className="mt-3.5 max-w-[440px]">Empat pesan, satu tebakan untuk tiap pesan. Balik kartunya dan lihat alasannya.</p>
          </div>
          <Latihan />
        </div>
      </section>

      <section className="w grid gap-[18px] pt-14 lg:grid-cols-[320px_1fr] lg:gap-16 lg:pt-[92px]">
        <div>
          <h2>Modus yang banyak dilaporkan</h2>
          <p className="mt-3.5">Jumlah laporan ke Indonesia Anti-Scam Centre sampai 31 Agustus 2026.</p>
          <p className="kecil mt-2.5">Sumber: OJK, lewat pemberitaan Kayo News.</p>
        </div>
        <ul className="modus">
          {MODUS.map(([nama, jumlah]) => (
            <li key={nama}><b>{nama}</b><div><i style={{ width: `${(jumlah / MODUS[0][1]) * 100}%` }} /></div><span>{jumlah.toLocaleString('id-ID')}</span></li>
          ))}
        </ul>
      </section>

      <section className="w pb-14 pt-14 lg:pb-[92px] lg:pt-[92px]">
        <div className="mb-7 flex items-baseline justify-between gap-5">
          <h2>Artikel terbaru</h2>
          <Link href="/artikel" className="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold">Semua artikel</Link>
        </div>
        {utama ? (
          <>
            <article className={utama.gambar ? 'grid items-center gap-[18px] lg:grid-cols-[1.15fr_1fr] lg:gap-12' : 'max-w-[820px]'}>
              <GambarArtikel src={utama.gambar} />
              <div>
                {utama.topik && <span className="topik">{utama.topik}</span>}
                <h3 className="mb-3 mt-1.5 !text-[27px] lg:!text-[34px]"><Link href={utama.href} className="!text-[#0F172A]">{utama.judul}</Link></h3>
                <p>{utama.cuplikan}</p>
                <p className="kecil mt-3"><time dateTime={utama.waktu}>{tanggal(utama.waktu)}</time></p>
              </div>
            </article>
            <div className="mt-7 grid lg:mt-11 lg:grid-cols-3 lg:gap-9">
              {lain.map((a) => (
                <article key={a.href} className="border-t border-[#D5DEEC] py-5">
                  {a.topik && <span className="topik">{a.topik}</span>}
                  <h3 className="mb-2.5 mt-1"><Link href={a.href} className="!text-[#0F172A]">{a.judul}</Link></h3>
                  <p className="kecil"><time dateTime={a.waktu}>{tanggal(a.waktu)}</time></p>
                </article>
              ))}
            </div>
          </>
        ) : <p className="kosong">Artikel pertama akan tampil di sini setelah terbit.</p>}
      </section>

      <section className="overflow-hidden bg-[#EAF1FF]">
        <div className="w grid items-end gap-2 pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-16">
          <div className="self-center pb-2 lg:pb-[72px]">
            <h2>Punya pengalaman? Tuliskan untuk orang lain.</h2>
            <p className="mb-[26px] mt-3.5">Siapa pun bisa mendaftar dan mengirim artikel. Admin meninjaunya sebelum terbit.</p>
            <div className="flex flex-wrap gap-3"><Link href="/sign-up" className="t t1">Daftar dan Menulis</Link><Narasi /></div>
          </div>
          <Image src="/prajurit.png" width={432} height={315} sizes="(min-width: 900px) 620px, 92vw" alt="Tujuh prajurit berbusana adat Nusantara membawa perisai bergambar simbol keamanan digital" className="-mr-5 mb-6 w-[92%] max-w-[620px] justify-self-end lg:-mr-20 lg:mb-9 lg:w-full" />
        </div>
      </section>
    </Halaman>
  );
}
