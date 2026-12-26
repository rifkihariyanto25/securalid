'use client';

import Halaman from '@/components/Halaman';

export default function GalatHalaman({ reset }) {
  return (
    <Halaman>
      <div className="w pb-16 pt-11 lg:pb-32 lg:pt-24">
        <h1>Halaman gagal dimuat</h1>
        <p className="mb-7 mt-4 max-w-[560px]">Server sedang tidak menjawab. Tunggu sebentar, lalu coba lagi.</p>
        <button type="button" className="t t1" onClick={reset}>Coba Lagi</button>
      </div>
    </Halaman>
  );
}
