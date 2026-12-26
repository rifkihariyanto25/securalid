import supabase from '@/lib/supabase';
import { cuplikan, STATUS_TERBIT } from '@/lib/artikel';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { data } = await supabase
    .from('artikel')
    .select('titleartikel, kontenartikel')
    .eq('idartikel', id)
    .in('artikel_status', STATUS_TERBIT)
    .maybeSingle();
  if (!data) return {};
  return { title: data.titleartikel, description: cuplikan(data.kontenartikel, 155) };
}

export default function DetailLayout({ children }) {
  return children;
}
