import Image from 'next/image';
import Halaman from '@/components/Halaman';
import { JsonLd, meta, URL_SITUS } from '@/lib/situs';

const TIM = [
  ['joshua', 'Joshua Barani', 'Koordinator Proyek', 'Universitas AKI'],
  ['irgi', 'Irgi', 'Asisten Koordinator', 'Universitas AKI'],
  ['yosia', 'Yosia Agus Permana', 'Frontend', 'Universitas AKI'],
  ['hendrik', 'Hendrik Prayoga', 'UI/UX', 'Telkom University'],
  ['dimas', 'Muhamad Dimas Nurzaky', 'UI/UX', 'Telkom University'],
  ['rifki', 'Rifki Aditya Hariyanto', 'Backend', 'Telkom University'],
  ['arif', 'Arif Pramudia Wardana', 'Backend', 'Telkom University'],
];

export const metadata = meta('Tentang dan tim SecuralID', `Tim SecuralID: ${TIM.map(([, nama]) => nama).join(', ')}.`, '/tentang');

export default function TentangPage() {
  return (
    <Halaman>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: `${URL_SITUS}/tentang`,
          mainEntity: {
            '@type': 'Organization',
            name: 'SecuralID',
            url: URL_SITUS,
            member: TIM.map(([foto, nama, peran, asal]) => ({
              '@type': 'Person', name: nama, jobTitle: peran, image: `${URL_SITUS}/anggota/${foto}.jpg`,
              affiliation: { '@type': 'CollegeOrUniversity', name: asal },
            })),
          },
        }}
      />
      <section className="overflow-hidden bg-[#EAF1FF]">
        <div className="w grid items-end gap-3 pt-9 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-16">
          <div className="self-center pb-3 lg:pb-16">
            <h1>Dibuat mahasiswa, untuk siapa saja</h1>
            <p className="mt-[18px] lg:text-xl">SecuralID lahir dari program magang Kominfo. Kami ingin keamanan digital bisa dipahami orang tua, teman, dan tetangga, bukan hanya orang teknologi.</p>
          </div>
          <Image src="/prajurit.png" width={432} height={315} priority sizes="(min-width: 900px) 600px, 92vw" alt="Tujuh prajurit berbusana adat Nusantara membawa perisai" className="-mr-5 mb-6 w-[92%] max-w-[600px] justify-self-end lg:-mr-20 lg:mb-9 lg:w-full" />
        </div>
      </section>
      <section className="w pb-[52px] pt-[52px] lg:pb-24 lg:pt-[88px]">
        <h2>Tim SecuralID</h2>
        <p className="mb-[26px] mt-3 lg:mb-10">Mahasiswa Universitas AKI dan Telkom University.</p>
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-[26px] lg:grid-cols-4 lg:gap-x-6 lg:gap-y-11">
          {TIM.map(([foto, nama, peran, asal]) => (
            <li key={foto}>
              <Image src={`/anggota/${foto}.jpg`} width={480} height={600} sizes="(min-width: 900px) 270px, 45vw" alt={`Foto ${nama}`} className="aspect-[4/5] w-full rounded-xl bg-slate-100 object-cover object-top" />
              <h3 className="mt-3 !text-base lg:!text-lg">{nama}</h3>
              <p className="kecil">{peran}<br />{asal}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="w pb-14 lg:pb-24">
        <h2>Bagaimana artikel kami ditulis</h2>
        <p className="mt-3 max-w-[680px]">Artikel disusun dari pengumuman resmi dan pemberitaan, lalu ditinjau admin sebelum terbit. Sumbernya ada di akhir setiap artikel supaya Anda bisa memeriksanya sendiri.</p>
      </section>
    </Halaman>
  );
}
