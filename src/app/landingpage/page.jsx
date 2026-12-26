import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, LockKeyhole, PenLine } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Narasi from '@/components/Narasi';

const ALASAN = [
  {
    Ikon: BookOpen,
    judul: 'Bahasanya mudah dipahami',
    isi: 'Topik keamanan digital dibahas dengan bahasa sehari-hari, tanpa perlu latar belakang teknis.',
  },
  {
    Ikon: LockKeyhole,
    judul: 'Fokus pada data pribadi',
    isi: 'Membantu Anda melindungi data pribadi agar tidak menjadi korban kejahatan digital.',
  },
  {
    Ikon: PenLine,
    judul: 'Siapa pun bisa menulis',
    isi: 'Daftar, kirim tulisan Anda, lalu admin meninjaunya sebelum artikel terbit.',
  },
];

const ANGGOTA = [
  { nama: 'Joshua Barani', peran: 'Koordinator Proyek', asal: 'Universitas AKI', foto: '/anggota/joshua.jpg' },
  { nama: 'Irgi', peran: 'Asisten Koordinator', asal: 'Universitas AKI', foto: '/anggota/Irgi.jpg' },
  { nama: 'Yosia Agus Permana', peran: 'Frontend', asal: 'Universitas AKI', foto: '/anggota/Yosia.jpg' },
  { nama: 'Hendrik Prayoga', peran: 'UI/UX', asal: 'Telkom University', foto: '/anggota/Hendrik.jpg' },
  { nama: 'Muhamad Dimas Nurzaky', peran: 'UI/UX', asal: 'Telkom University', foto: '/anggota/Dimas.jpg' },
  { nama: 'Rifki Aditya Hariyanto', peran: 'Backend', asal: 'Telkom University', foto: '/anggota/Rifki.jpg' },
  { nama: 'Arif Pramudia Wardana', peran: 'Backend', asal: 'Telkom University', foto: '/anggota/Arif.jpg' },
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-blue-700 via-blue-600 to-sky-500 text-white md:bg-gradient-to-r">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:min-h-[600px] md:grid-cols-2 md:py-16">
            <div className="masuk">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight lg:text-5xl">
                Yuk, melek keamanan digital bareng SecuralID!
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed">
                Komunitas terbuka untuk belajar menjaga data pribadi, supaya ruang online lebih aman bagi semua orang.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/artikelpage" className="tombol bg-white text-blue-700 hover:bg-blue-50">Baca Artikel</Link>
                <Narasi />
              </div>
            </div>
            <Image
              src="/icon hero.png"
              alt="Enam prajurit berbusana adat Nusantara membawa perisai bergambar gembok dan simbol keamanan digital"
              width={568}
              height={526}
              priority
              className="masuk mx-auto w-full max-w-sm md:max-w-md"
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Kenapa belajar di SecuralID?</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
            {ALASAN.map(({ Ikon, judul, isi }) => (
              <li key={judul}>
                <Ikon size={28} className="text-blue-600" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{judul}</h3>
                <p className="mt-2 leading-relaxed">{isi}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="tim" className="scroll-mt-16 bg-blue-50">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Tim di balik SecuralID</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              SecuralID dibuat oleh mahasiswa Universitas AKI dan Telkom University dalam program magang Kominfo.
            </p>
            <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 md:gap-x-6">
              {ANGGOTA.map(({ nama, peran, asal, foto }) => (
                <li key={nama} className="w-[calc(50%-0.5rem)] md:w-[calc(25%-1.125rem)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-white">
                    <Image src={foto} alt={`Foto ${nama}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top" />
                  </div>
                  <h3 className="mt-3 font-semibold leading-snug text-slate-900">{nama}</h3>
                  <p className="text-sm text-blue-700">{peran}</p>
                  <p className="text-sm text-slate-600">{asal}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
