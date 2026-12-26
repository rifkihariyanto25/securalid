import supabase from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Dipanggil Vercel Cron setiap hari (vercel.json) agar proyek Supabase gratis tidak dijeda karena sepi.
export async function GET() {
  const { error } = await supabase.from('artikel').select('idartikel').limit(1);
  return Response.json({ aktif: !error }, { status: error ? 503 : 200 });
}
