import Image from 'next/image';
import Link from 'next/link';
import Logo from './Logo';

export default function AuthLayout({ judul, keterangan, error, children }) {
  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 bg-blue-700 lg:block">
        <Image src="/background.png" alt="" fill priority sizes="50vw" className="object-cover" />
      </div>
      <main className="flex w-full flex-col justify-center px-4 py-10 sm:px-8 lg:w-1/2">
        <div className="mx-auto w-full max-w-md">
          <Link href="/landingpage" aria-label="SecuralID, ke Beranda" className="inline-flex min-h-[44px] items-center">
            <Logo className="text-2xl" />
          </Link>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">{judul}</h1>
          <p className="mt-2">{keterangan}</p>
          {error && <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
