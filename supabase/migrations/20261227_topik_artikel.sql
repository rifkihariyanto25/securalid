-- Topik artikel. Kosong untuk artikel lama.
alter table public.artikel add column if not exists kategori text
  check (kategori in ('Penipuan', 'Keuangan', 'Kata sandi', 'Data pribadi', 'Media sosial'));
comment on column public.artikel.kategori is 'Topik artikel. Kosong untuk artikel lama.';
grant select (kategori) on public.artikel to anon;

-- Peran admin bisa diganti dari dasbor. Kebijakan admin_ubah tetap hanya mengizinkan super admin.
grant update (is_super_admin) on public.admin to authenticated;
