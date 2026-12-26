'use client';

import { useEffect, useRef } from 'react';

export default function Dialog({ judul, onTutup, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onTutup} aria-labelledby="judul-dialog" className="w-[calc(100%-2rem)] max-w-md rounded-xl p-5 backdrop:bg-slate-900/50 sm:p-6">
      <h2 id="judul-dialog" className="mb-4 text-xl font-semibold text-slate-900">{judul}</h2>
      {children}
    </dialog>
  );
}
