import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

// Peran ('super', 'admin', atau 'penulis') dihitung database dari sesi masuk, bukan dari penyimpanan browser.
export const ambilPeran = async () => (await supabase.rpc('peran_saya')).data || 'penulis'

export default supabase
