import Link from 'next/link';
import Halaman from '@/components/Halaman';

export const metadata = { title: 'Halaman tidak ada' };

export default function NotFound() {
  return (
    <Halaman>
      <div className="w pb-16 pt-11 lg:pb-32 lg:pt-24">
        <h1>Halaman ini tidak ada</h1>
        <p className="mb-7 mt-4 max-w-[560px]">Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan. Kalau Anda membukanya dari sebuah pesan, periksa dulu pesannya.</p>
        <div className="flex flex-wrap gap-3"><Link className="t t1" href="/">Ke Beranda</Link><Link className="t t2" href="/cek-pesan">Cek Pesan</Link></div>
      </div>
    </Halaman>
  );
}
