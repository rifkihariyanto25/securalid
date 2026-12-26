import { Loader2 } from 'lucide-react';

export const Memuat = ({ teks = 'Memuat data...' }) => (
  <p role="status" className="flex items-center justify-center gap-3 py-12">
    <Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> {teks}
  </p>
);

export const Galat = ({ teks }) => (
  <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">{teks}</p>
);

export const JudulHalaman = ({ judul, keterangan, children }) => (
  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{judul}</h1>
      {keterangan && <p className="mt-1.5">{keterangan}</p>}
    </div>
    {children}
  </div>
);
