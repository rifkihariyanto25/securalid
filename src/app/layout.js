import { Plus_Jakarta_Sans } from 'next/font/google';
import { JsonLd, URL_SITUS } from '@/lib/situs';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'] });

const KETERANGAN = 'Belajar mengenali penipuan digital, menjaga akun, dan melindungi data pribadi dengan bahasa Indonesia yang mudah dipahami.';

export const metadata = {
  metadataBase: new URL(URL_SITUS),
  title: { default: 'SecuralID: Kenali penipuan digital sebelum tertipu', template: '%s | SecuralID' },
  description: KETERANGAN,
  applicationName: 'SecuralID',
  openGraph: { siteName: 'SecuralID', locale: 'id_ID', type: 'website', description: KETERANGAN },
  twitter: { card: 'summary_large_image' },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'Organization', '@id': `${URL_SITUS}/#organisasi`, name: 'SecuralID', url: URL_SITUS, logo: `${URL_SITUS}/logo.png`, description: KETERANGAN },
              { '@type': 'WebSite', '@id': `${URL_SITUS}/#situs`, name: 'SecuralID', url: URL_SITUS, inLanguage: 'id-ID', publisher: { '@id': `${URL_SITUS}/#organisasi` } },
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}
