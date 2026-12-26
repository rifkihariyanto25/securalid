import { satuArtikel } from '@/lib/artikelServer';
import { gambarBagikan } from '@/lib/gambarBagikan';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Judul artikel SecuralID';
export const revalidate = 300;

export default async function Image({ params }) {
  const a = await satuArtikel((await params).slug);
  return gambarBagikan(a?.titleartikel || 'SecuralID', a?.kategori || 'Keamanan digital');
}
