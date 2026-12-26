import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function GambarArtikel({ src, className = '' }) {
  const [gagal, setGagal] = useState(false);
  if (!src || gagal) {
    return (
      <div className={`flex items-center justify-center bg-blue-100 text-blue-600 ${className}`}>
        <ShieldCheck size={48} strokeWidth={1.5} aria-hidden="true" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" onError={() => setGagal(true)} className={`object-cover ${className}`} />;
}
