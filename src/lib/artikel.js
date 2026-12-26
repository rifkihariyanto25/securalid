export const STATUS_TERBIT = ['approved', 'published']

export const STATUS = {
  pending: { teks: 'Menunggu', kelas: 'bg-amber-100 text-amber-900' },
  reviewed: { teks: 'Ditinjau', kelas: 'bg-slate-200 text-slate-800' },
  approved: { teks: 'Disetujui', kelas: 'bg-blue-100 text-blue-800' },
  published: { teks: 'Dipublikasikan', kelas: 'bg-green-100 text-green-800' },
  rejected: { teks: 'Ditolak', kelas: 'bg-red-100 text-red-800' },
}

export const tanggal = (nilai) =>
  new Date(nilai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

export const cuplikan = (teks = '', panjang = 140) => {
  const rapi = (teks || '').replace(/\s+/g, ' ').trim()
  return rapi.length > panjang ? `${rapi.slice(0, panjang).trimEnd()}...` : rapi
}
