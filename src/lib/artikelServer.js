import supabase from './supabase'
import { STATUS_TERBIT } from './artikel'

// Email penulis sengaja tidak diambil agar tidak tampil ke publik.
const KOLOM = 'idartikel, titleartikel, kontenartikel, gambar_artikel, kategori, created_at, update_at'

// Saat situs sudah berjalan, galat dilempar supaya halaman lama tetap tampil. Saat build, halaman dibuat dulu tanpa artikel.
const hasil = ({ data, error }) => {
  if (!error) return data
  if (process.env.NEXT_PHASE === 'phase-production-build') return null
  throw new Error(`Artikel gagal dimuat: ${error.message}`)
}

export const daftarArtikel = async ({ topik, batas } = {}) => {
  let kueri = supabase.from('artikel').select(KOLOM).in('artikel_status', STATUS_TERBIT)
    .order('created_at', { ascending: false }).order('idartikel', { ascending: false })
  if (topik) kueri = kueri.eq('kategori', topik)
  if (batas) kueri = kueri.limit(batas)
  return hasil(await kueri)
}

export const satuArtikel = async (slug) => {
  const id = parseInt(slug, 10)
  if (!id) return null
  return hasil(await supabase.from('artikel').select(KOLOM).eq('idartikel', id).in('artikel_status', STATUS_TERBIT).maybeSingle())
}
