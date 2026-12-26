'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Pause, Volume2 } from 'lucide-react';

const Karakter = dynamic(() => import('./Karakter'), { ssr: false });

export default function Narasi() {
  const audioRef = useRef(null);
  const [diputar, setDiputar] = useState(false);

  const alihkan = () => {
    if (diputar) audioRef.current.pause();
    else audioRef.current.play().catch(() => setDiputar(false));
  };

  return (
    <>
      <button type="button" onClick={alihkan} className="tombol border border-white/70 text-white hover:bg-white/10">
        {diputar ? <Pause size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
        {diputar ? 'Hentikan narasi' : 'Dengarkan narasi'}
      </button>
      <audio
        ref={audioRef}
        src="/audio/narasi-web.mp3"
        preload="none"
        onPlay={() => setDiputar(true)}
        onPause={() => setDiputar(false)}
        onEnded={() => setDiputar(false)}
      />
      {diputar && <Karakter />}
    </>
  );
}
