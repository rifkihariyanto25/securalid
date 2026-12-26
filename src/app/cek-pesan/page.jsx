import CekPesan from '@/components/CekPesan';
import Halaman from '@/components/Halaman';
import { meta } from '@/lib/situs';

export const metadata = meta('Cek pesan penipuan', 'Jawab lima pertanyaan untuk mengetahui apakah pesan WhatsApp, SMS, atau email yang Anda terima punya tanda penipuan.', '/cek-pesan');

export default function CekPesanPage() {
  return (
    <Halaman>
      <div className="w pb-12 pt-9 lg:pb-24 lg:pt-16">
        <h1>Cek pesan yang Anda terima</h1>
        <p className="mb-8 mt-3.5 max-w-[640px]">Jawab sesuai isi pesannya. Jawaban Anda tidak disimpan dan tidak dikirim ke mana pun.</p>
        <CekPesan />
      </div>
    </Halaman>
  );
}
