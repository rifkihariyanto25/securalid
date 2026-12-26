import { alamatArtikel, TOPIK } from '@/lib/artikel';
import { daftarArtikel } from '@/lib/artikelServer';
import { URL_SITUS } from '@/lib/situs';

export const revalidate = 300;

export default async function sitemap() {
  const artikel = (await daftarArtikel()) || [];
  const topik = TOPIK.filter((t) => artikel.some((a) => a.kategori === t.nama));
  return [
    ...['', '/artikel', '/cek-pesan', '/bantuan', '/tentang'].map((p) => ({ url: URL_SITUS + p })),
    ...topik.map((t) => ({ url: `${URL_SITUS}/topik/${t.slug}` })),
    ...artikel.map((a) => ({ url: URL_SITUS + alamatArtikel(a), lastModified: a.update_at || a.created_at })),
  ];
}
