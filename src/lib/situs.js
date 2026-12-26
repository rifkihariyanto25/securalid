const alamat =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://secural-id.vercel.app';

export const URL_SITUS = alamat.replace(/\/$/, '');

export const meta = (judul, description, path) => ({
  title: judul,
  description,
  alternates: { canonical: path },
  openGraph: { title: judul, description, url: path, siteName: 'SecuralID', locale: 'id_ID', type: 'website', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SecuralID, kenali tandanya sebelum tertipu' }] },
});

// "<" diganti agar isi artikel tidak pernah bisa menutup tag script.
export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
