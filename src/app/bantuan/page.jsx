import { Phone } from 'lucide-react';
import Halaman from '@/components/Halaman';
import LangkahBantuan from '@/components/LangkahBantuan';
import { meta } from '@/lib/situs';

export const metadata = meta('Terlanjur tertipu? Lakukan ini', 'Empat langkah pertama setelah tertipu transfer: hubungi bank, simpan bukti, lapor ke Indonesia Anti-Scam Centre, dan amankan akun.', '/bantuan');

export default function BantuanPage() {
  return (
    <Halaman>
      <div className="w grid items-start gap-7 pb-12 pt-9 lg:grid-cols-[1fr_360px] lg:gap-[72px] lg:pb-24 lg:pt-16">
        <div>
          <h1>Terlanjur tertipu? Mulai dari sini</h1>
          <p className="mb-7 mt-4 lg:mb-9 lg:text-xl">Ini bukan salah Anda. Semakin cepat melapor, semakin besar peluang dana bisa diselamatkan.</p>
          <LangkahBantuan />
        </div>
        <aside className="panggung lg:sticky lg:top-24">
          <h2 className="!text-2xl">Kontak resmi OJK</h2>
          <div className="my-5 flex flex-col gap-3">
            <a className="t t5 penuh" href="tel:157"><Phone aria-hidden="true" /> Telepon 157</a>
            <a className="t t2 penuh" href="https://iasc.ojk.go.id" target="_blank" rel="noopener noreferrer">Lapor di iasc.ojk.go.id</a>
          </div>
          <p>WhatsApp <a href="https://wa.me/6281157157157" target="_blank" rel="noopener noreferrer" className="font-bold">081 157 157 157</a><br />Email <a href="mailto:konsumen@ojk.go.id" className="font-bold">konsumen@ojk.go.id</a></p>
          <p className="kecil mt-4">Pelaporan IASC hanya lewat situs di atas. Waspadai situs tiruan yang mengatasnamakan IASC.</p>
        </aside>
      </div>
    </Halaman>
  );
}
