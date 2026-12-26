const pindah = (source, destination) => ({ source, destination, permanent: true });

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Alamat lama tetap berfungsi setelah halaman dipindah.
  redirects: async () => [
    pindah('/landingpage', '/'),
    pindah('/artikelpage', '/artikel'),
    pindah('/artikelpage/:id', '/artikel/:id'),
    pindah('/artikel/view/:id', '/dasbor/artikel/:id'),
    pindah('/artikel/edit/:id', '/dasbor/tulis/:id'),
    pindah('/artikel/tambah', '/dasbor/tulis'),
    pindah('/overview', '/dasbor'),
    pindah('/pengguna', '/dasbor/orang'),
    pindah('/admin', '/dasbor/admin'),
    pindah('/pengaturan', '/dasbor/akun'),
  ],
};

export default nextConfig;
