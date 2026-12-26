import { Loader2 } from 'lucide-react';

export const Memuat = ({ teks = 'Memuat data...' }) => (
  <p role="status" className="muat"><Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> {teks}</p>
);

export const Galat = ({ teks }) => <p role="alert" className="galat">{teks}</p>;
