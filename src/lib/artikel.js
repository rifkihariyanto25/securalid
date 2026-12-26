export const STATUS_TERBIT = ['approved', 'published']

export const STATUS = {
  pending: { teks: 'Menunggu', kelas: 'a' },
  reviewed: { teks: 'Sedang diperiksa', kelas: 'b' },
  approved: { teks: 'Terbit', kelas: 'c' },
  published: { teks: 'Terbit', kelas: 'c' },
  rejected: { teks: 'Dikembalikan', kelas: 'd' },
}

export const TOPIK = [
  { nama: 'Penipuan', slug: 'penipuan', keterangan: 'Modus penipuan digital yang sedang terjadi dan cara mengenalinya sebelum tertipu.' },
  { nama: 'Keuangan', slug: 'keuangan', keterangan: 'Pinjaman online, investasi, QRIS, dan transaksi digital yang aman.' },
  { nama: 'Kata sandi', slug: 'kata-sandi', keterangan: 'Cara menjaga akun dengan kata sandi, passkey, dan verifikasi dua langkah.' },
  { nama: 'Data pribadi', slug: 'data-pribadi', keterangan: 'Hak Anda atas data pribadi dan cara mencegah penyalahgunaannya.' },
  { nama: 'Media sosial', slug: 'media-sosial', keterangan: 'Keamanan WhatsApp, media sosial, dan perlindungan anak di ruang digital.' },
]

export const tanggal = (nilai) =>
  new Date(nilai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' })

export const polos = (teks = '') =>
  (teks || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^(#{2} |- |\d+\. )/gm, '').replace(/==/g, '').replace(/\s+/g, ' ').trim()

export const cuplikan = (teks, panjang = 140) => {
  const rapi = polos(teks)
  return rapi.length > panjang ? `${rapi.slice(0, panjang).replace(/\s+\S*$/, '')}...` : rapi
}

// Paragraf pertama artikel ditulis sebagai ringkasan, jadi dipakai utuh di hasil pencarian selama tidak kepanjangan.
export const deskripsi = (teks) => {
  const awal = polos(blok(teks)[0])
  return awal.length >= 70 && awal.length <= 165 ? awal : cuplikan(teks, 155)
}

export const menitBaca = (teks) => Math.max(1, Math.round(polos(teks).split(' ').length / 200))

export const blok = (teks = '') => (teks || '').split(/\n{2,}/).filter((b) => b.trim())

// Nomor di depan dipakai untuk mencari artikel, jadi alamat tetap berfungsi walau judulnya diubah.
export const alamatArtikel = ({ idartikel, titleartikel }) => {
  const kata = titleartikel.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').slice(0, 70).replace(/^-+|-+$/g, '')
  return `/artikel/${idartikel}${kata && `-${kata}`}`
}

const HARI = 86400000
export const lamaMenunggu = (sejak, kini = Date.now()) => {
  const hari = Math.floor((kini - new Date(sejak)) / HARI)
  return hari < 1 ? 'hari ini' : `${hari} hari`
}

// Hanya data yang dipakai daftar yang dikirim ke browser, bukan seluruh isi artikel.
export const ringkas = (a) => ({
  href: alamatArtikel(a),
  judul: a.titleartikel,
  topik: a.kategori,
  gambar: a.gambar_artikel,
  waktu: a.created_at,
  cuplikan: deskripsi(a.kontenartikel),
})
