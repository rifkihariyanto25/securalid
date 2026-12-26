import { notFound } from 'next/navigation';
import HalamanArtikel from '@/components/HalamanArtikel';
import { TOPIK } from '@/lib/artikel';
import { daftarArtikel } from '@/lib/artikelServer';
import { meta } from '@/lib/situs';

export const revalidate = 300;
export const dynamicParams = false;
export const generateStaticParams = () => TOPIK.map(({ slug }) => ({ topik: slug }));

const cari = async (params) => {
  const { topik } = await params;
  return TOPIK.find((t) => t.slug === topik) || notFound();
};

export async function generateMetadata({ params }) {
  const t = await cari(params);
  return meta(`Artikel ${t.nama.toLowerCase()}`, t.keterangan, `/topik/${t.slug}`);
}

export default async function TopikPage({ params }) {
  const t = await cari(params);
  return <HalamanArtikel judul={t.nama} keterangan={t.keterangan} topik={t.nama} artikel={await daftarArtikel({ topik: t.nama })} />;
}
