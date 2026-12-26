import { useEffect, useState } from 'react';
import supabase from './supabase';

export default function useArtikel(id, { admin, email }) {
  const [artikel, setArtikel] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase
      .from('artikel')
      .select('*')
      .eq('idartikel', id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) setError('Artikel gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
        else if (!data || (!admin && data.penulisartikel !== email)) setError('Artikel tidak ditemukan atau bukan milik Anda.');
        else setArtikel(data);
      });
  }, [id, admin, email]);

  return { artikel, setArtikel, error };
}
