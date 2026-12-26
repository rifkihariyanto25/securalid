import { useEffect, useState } from 'react';
import supabase from './supabase';

// Artikel yang boleh dilihat pemilik sesi. null berarti masih dimuat.
export default function useDaftar({ admin, email }) {
  const [artikel, setArtikel] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let kueri = supabase.from('artikel').select('*').order('created_at', { ascending: false });
    if (!admin) kueri = kueri.eq('penulisartikel', email);
    kueri.then(({ data, error }) => (error ? setError('Artikel gagal dimuat. Muat ulang halaman untuk mencoba lagi.') : setArtikel(data)));
  }, [admin, email]);

  return { artikel, setArtikel, error, setError };
}
