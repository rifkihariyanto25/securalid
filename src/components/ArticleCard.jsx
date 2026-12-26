import Link from 'next/link';
import { cuplikan, tanggal } from '@/lib/artikel';
import GambarArtikel from './GambarArtikel';

export default function ArticleCard({ artikel, utama = false }) {
  return (
    <article className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors focus-within:border-blue-600 hover:border-blue-600 ${utama ? 'md:grid md:grid-cols-2' : ''}`}>
      <GambarArtikel src={artikel.gambar_artikel} className={`aspect-video w-full ${utama ? 'md:h-full' : ''}`} />
      <div className={utama ? 'p-5 md:self-center md:p-10' : 'p-5'}>
        <time dateTime={artikel.created_at} className="text-sm text-slate-600">{tanggal(artikel.created_at)}</time>
        <h2 className={`mt-2 break-words font-semibold leading-snug text-slate-900 group-hover:text-blue-700 ${utama ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          <Link href={`/artikelpage/${artikel.idartikel}`} className="after:absolute after:inset-0">{artikel.titleartikel}</Link>
        </h2>
        <p className="mt-2 break-words leading-relaxed">{cuplikan(artikel.kontenartikel, utama ? 220 : 120)}</p>
      </div>
    </article>
  );
}
