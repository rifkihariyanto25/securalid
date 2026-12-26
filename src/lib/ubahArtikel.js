import supabase from './supabase'

// Mengembalikan baris terbaru, atau null bila gagal atau ditolak aturan database.
export const ubahArtikel = async (id, perubahan) => {
  const { data, error } = await supabase
    .from('artikel')
    .update({ ...perubahan, update_at: new Date().toISOString() })
    .eq('idartikel', id)
    .select('*')
    .maybeSingle()
  return error ? null : data
}
