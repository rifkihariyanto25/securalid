import Image from 'next/image';
import Link from 'next/link';
import Logo from './Logo';

export default function AuthLayout({ judul, keterangan, error, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="flex flex-col justify-center px-5 pb-14 pt-7 lg:px-[72px] lg:py-14">
        <div className="mx-auto w-full max-w-[420px]">
          <Link href="/" aria-label="SecuralID, ke Beranda"><Logo /></Link>
          <h1 className="mb-2.5 mt-7 !text-[32px] lg:mt-10 lg:!text-[40px]">{judul}</h1>
          <p className="mb-7 break-words">{keterangan}</p>
          {error && <p role="alert" className="galat mb-6">{error}</p>}
          {children}
        </div>
      </main>
      <aside aria-label="Pengingat keamanan" className="hidden flex-col justify-between gap-8 overflow-hidden bg-[#EAF1FF] px-14 pt-14 lg:flex">
        <p className="max-w-[460px] text-[30px] font-bold leading-[1.35] text-[#0F172A]">Petugas resmi tidak pernah meminta kata sandi atau kode OTP Anda.</p>
        <Image src="/prajurit.png" width={432} height={315} sizes="560px" alt="" className="-mr-14 mb-10 w-full max-w-[560px] self-end" />
      </aside>
    </div>
  );
}
