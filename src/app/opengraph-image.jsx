import { gambarBagikan } from '@/lib/gambarBagikan';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SecuralID, kenali tandanya sebelum tertipu';

export default function Image() {
  return gambarBagikan('Kenali tandanya sebelum tertipu', 'Literasi keamanan digital dalam bahasa Indonesia');
}
