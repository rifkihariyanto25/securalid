import Link from 'next/link';
import Logo from './Logo';

const TAUTAN = [
  [['Artikel', '/artikel'], ['Cek Pesan', '/cek-pesan'], ['Butuh Bantuan', '/bantuan']],
  [['Tentang', '/tentang'], ['Daftar', '/sign-up'], ['Masuk', '/login']],
];

export default function Footer() {
  return (
    <footer className="kaki">
      <div className="w">
        <div className="atas">
          <div>
            <Link href="/" aria-label="SecuralID, ke Beranda"><Logo terang /></Link>
            <p>Belajar mengenali penipuan digital dan menjaga data pribadi, dengan bahasa yang mudah.</p>
          </div>
          <nav aria-label="Kaki halaman" className="tl">
            {TAUTAN.map((kolom, i) => (
              <div key={i}>{kolom.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>
            ))}
          </nav>
        </div>
        <p className="bawah">© {new Date().getFullYear()} SecuralID. Inisiatif dari program magang Kominfo.</p>
      </div>
    </footer>
  );
}
