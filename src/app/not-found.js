import Link from 'next/link';
import Logo from '@/components/Logo';

export const metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo className="text-2xl" />
      <h1 className="mt-8 text-3xl font-bold text-slate-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-md">Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan.</p>
      <Link href="/landingpage" className="tombol-utama mt-6">Kembali ke Beranda</Link>
    </main>
  );
}
