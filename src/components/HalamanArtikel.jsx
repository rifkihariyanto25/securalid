import { ringkas } from '@/lib/artikel';
import DaftarArtikel from './DaftarArtikel';
import Halaman from './Halaman';

export default function HalamanArtikel({ judul, keterangan, artikel, topik }) {
  return (
    <Halaman>
      <div className="w pb-12 pt-9 lg:pb-[88px] lg:pt-16">
        <h1>{judul}</h1>
        <p className="mt-3.5 max-w-[620px]">{keterangan}</p>
        {artikel ? <DaftarArtikel key={topik} artikel={artikel.map(ringkas)} topik={topik} /> : <p className="kosong mt-8">Artikel sedang tidak bisa dimuat. Coba lagi beberapa menit lagi.</p>}
      </div>
    </Halaman>
  );
}
