# SecuralID

Situs web edukasi keamanan digital dan perlindungan data pribadi. Aplikasi ini memuat artikel serta panel untuk mengelola artikel dan pengguna.

Situs: https://secural-id.vercel.app/

## Fitur

- Halaman utama interaktif dengan animasi dan narasi audio
- Daftar dan detail artikel
- Pengelolaan artikel beserta status dan komentar admin
- Pengelolaan pengguna
- Registrasi, proses masuk, dan pengaturan ulang kata sandi

## Teknologi

- Next.js 15 dan React 19
- Supabase
- Tailwind CSS 3
- Framer Motion, Lottie, Swiper, dan Recharts

## Struktur Proyek

| Lokasi | Isi |
|---|---|
| `src/app` | Halaman aplikasi |
| `src/components` | Komponen antarmuka |
| `src/lib/supabase.js` | Koneksi Supabase |
| `supabase/migrations` | Skema basis data |

## Cara Menjalankan

Prasyarat: Node.js 18 atau lebih baru dan proyek Supabase.

```bash
git clone https://github.com/rifkihariyanto25/securelid.git
cd securelid
npm install
```

Buat berkas `.env.local` dengan isi berikut.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

```bash
npm run dev
```

Aplikasi tersedia di `http://localhost:3000`.
