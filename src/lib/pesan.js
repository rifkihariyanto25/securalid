const PESAN = {
  'Invalid login credentials': 'Email atau kata sandi salah.',
  'Email not confirmed': 'Email belum dikonfirmasi. Buka tautan di email pendaftaran Anda.',
  'User already registered': 'Email ini sudah terdaftar. Silakan masuk.',
  'New password should be different from the old password.': 'Kata sandi baru harus berbeda dari yang lama.',
  'Auth session missing!': 'Tautan sudah tidak berlaku. Minta tautan baru.',
}

export const pesanError = (error) => {
  const asli = error?.message || ''
  if (PESAN[asli]) return PESAN[asli]
  if (/password should be at least/i.test(asli)) return 'Kata sandi terlalu pendek.'
  if (/rate limit|security purposes/i.test(asli)) return 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.'
  if (/fetch/i.test(asli)) return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
  return 'Terjadi kesalahan. Coba lagi sebentar lagi.'
}
