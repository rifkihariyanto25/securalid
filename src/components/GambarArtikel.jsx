'use client';

import { useState } from 'react';

// Artikel tanpa foto, atau fotonya rusak, tampil sebagai teks saja.
export default function GambarArtikel({ src, className = '', utama = false }) {
  const [gagal, setGagal] = useState(false);
  if (!src || gagal) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={1200} height={675} loading={utama ? 'eager' : 'lazy'} fetchPriority={utama ? 'high' : undefined} onError={() => setGagal(true)} className={`aspect-video w-full rounded-xl object-cover ${className}`} />
  );
}
