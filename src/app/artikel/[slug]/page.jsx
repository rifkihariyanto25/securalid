import { cache } from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import GambarArtikel from '@/components/GambarArtikel';
import Halaman from '@/components/Halaman';
import IsiArtikel from '@/components/IsiArtikel';
import { alamatArtikel, deskripsi, menitBaca, tanggal, TOPIK } from '@/lib/artikel';
import { daftarArtikel, satuArtikel } from '@/lib/artikelServer';
import { JsonLd, meta, URL_SITUS } from '@/lib/situs';

export const revalidate = 300;
// Artikel yang sudah terbit dibuat saat build. Artikel baru dibuat saat pertama kali dibuka.
export const generateStaticParams = async () => ((await daftarArtikel()) || []).map((a) => ({ slug: alamatArtikel(a).split('/').pop() }));

const ambil = cache(async (slug) => (await satuArtikel(slug)) || notFound());

export async function generateMetadata({ params }) {
  const a = await ambil((await params).slug);
  const dasar = meta(a.titleartikel, deskripsi(a.kontenartikel), alamatArtikel(a));
  return {
    ...dasar,
    openGraph: { ...dasar.openGraph, images: [{ url: `${alamatArtikel(a)}/opengraph-image`, width: 1200, height: 630, alt: a.titleartikel }], type: 'article', publishedTime: a.created_at, modifiedTime: a.update_at || a.created_at, section: a.kategori || undefined },
  };
}

export default async function BacaPage({ params }) {
  const { slug } = await params;
  const a = await ambil(slug);
  const alamat = alamatArtikel(a);
  if (`/artikel/${slug}` !== alamat) permanentRedirect(alamat);

  const topik = TOPIK.find((t) => t.nama === a.kategori);
  const semua = (await daftarArtikel()) || [];
  const lain = semua.filter((x) => x.idartikel !== a.idartikel);
  const terkait = [...lain.filter((x) => topik && x.kategori === a.kategori), ...lain.filter((x) => !topik || x.kategori !== a.kategori)].slice(0, 3);
  const jejak = [['Beranda', '/'], ['Artikel', '/artikel'], ...(topik ? [[topik.nama, `/topik/${topik.slug}`]] : []), [a.titleartikel, alamat]];

  return (
    <Halaman>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article', headline: a.titleartikel, description: deskripsi(a.kontenartikel), inLanguage: 'id-ID',
              mainEntityOfPage: URL_SITUS + alamat, datePublished: a.created_at, dateModified: a.update_at || a.created_at,
              image: new URL(a.gambar_artikel || `${alamat}/opengraph-image`, URL_SITUS).href, articleSection: a.kategori || undefined,
              author: { '@id': `${URL_SITUS}/#organisasi` }, publisher: { '@id': `${URL_SITUS}/#organisasi` },
            },
            { '@type': 'BreadcrumbList', itemListElement: jejak.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: URL_SITUS + item })) },
          ],
        }}
      />
      <div className="mx-auto max-w-[736px] px-5 pb-12 pt-6 lg:px-6 lg:pb-20 lg:pt-12">
        <Link href="/artikel" className="inline-flex min-h-[44px] items-center gap-2 font-semibold"><ArrowLeft size={20} aria-hidden="true" /> Semua artikel</Link>
        <article>
          {topik && <Link href={`/topik/${topik.slug}`} className="topik mt-2 flex min-h-[44px] w-fit items-center">{topik.nama}</Link>}
          <h1 className="mb-3.5 mt-1 break-words !text-[32px] lg:!text-[44px]">{a.titleartikel}</h1>
          <p className="kecil"><time dateTime={a.created_at}>{tanggal(a.created_at)}</time>, {menitBaca(a.kontenartikel)} menit membaca</p>
          <GambarArtikel src={a.gambar_artikel} utama className="mt-7" />
          <div className="mt-8"><IsiArtikel teks={a.kontenartikel} /></div>
        </article>
        <aside className="mt-11 flex flex-col justify-between gap-[18px] rounded-xl bg-[#EAF1FF] p-6 lg:flex-row lg:items-center">
          <div><h2 className="!text-xl">Terlanjur tertipu?</h2><p>Hubungi bank Anda sekarang, lalu ikuti langkah berikutnya.</p></div>
          <Link href="/bantuan" className="t t5">Lihat Langkahnya</Link>
        </aside>
        {terkait.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-2">Baca juga</h2>
            {terkait.map((t) => (
              <article key={t.idartikel} className="border-t border-[#D5DEEC] py-[18px]">
                {t.kategori && <span className="topik">{t.kategori}</span>}
                <h3><Link href={alamatArtikel(t)} className="!text-[#0F172A]">{t.titleartikel}</Link></h3>
              </article>
            ))}
          </section>
        )}
      </div>
    </Halaman>
  );
}
