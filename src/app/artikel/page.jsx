import HalamanArtikel from '@/components/HalamanArtikel';
import { daftarArtikel } from '@/lib/artikelServer';
import { meta } from '@/lib/situs';

export const revalidate = 300;
const KETERANGAN = 'Cara mengenali penipuan terbaru, menjaga akun, dan melindungi data pribadi. Setiap artikel mencantumkan sumbernya.';
export const metadata = meta('Artikel keamanan digital', KETERANGAN, '/artikel');

export default async function ArtikelPage() {
  return <HalamanArtikel judul="Artikel" keterangan={KETERANGAN} artikel={await daftarArtikel()} />;
}
