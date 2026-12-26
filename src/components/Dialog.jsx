'use client';

import { useEffect, useRef } from 'react';

export default function Dialog({ judul, onTutup, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onTutup} onClick={(e) => e.target === e.currentTarget && onTutup()} aria-labelledby="judul-dialog">
      <h2 id="judul-dialog" className="mb-4 !text-xl">{judul}</h2>
      {children}
    </dialog>
  );
}
