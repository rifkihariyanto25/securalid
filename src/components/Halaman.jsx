import Footer from './footer';
import Navbar from './navbar';

export default function Halaman({ children, className = '' }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="isi" className={`flex-grow ${className}`}>{children}</main>
      <Footer />
    </div>
  );
}
