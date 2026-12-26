import { URL_SITUS } from '@/lib/situs';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/dasbor', '/api/'] }, sitemap: `${URL_SITUS}/sitemap.xml` };
}
