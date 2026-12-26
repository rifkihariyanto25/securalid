import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "SecuralID | Literasi keamanan digital",
    template: "%s | SecuralID",
  },
  description:
    "SecuralID adalah komunitas terbuka untuk belajar keamanan digital dan perlindungan data pribadi dalam bahasa Indonesia.",
  openGraph: {
    siteName: "SecuralID",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
