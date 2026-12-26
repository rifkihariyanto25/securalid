-- Aturan akses SecuralID. Tidak ada baris data yang dihapus atau diubah.

-- 1. Peran dibaca dari tabel admin memakai email pada sesi masuk
create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function private.email_saya() returns text
language sql stable set search_path = '' as $$
  select lower(auth.jwt() ->> 'email')
$$;

create or replace function private.adalah_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin where lower(email) = private.email_saya())
$$;

create or replace function private.adalah_super_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin where lower(email) = private.email_saya() and is_super_admin)
$$;

create or replace function public.peran_saya() returns text
language sql stable set search_path = '' as $$
  select case
    when private.adalah_super_admin() then 'super'
    when private.adalah_admin() then 'admin'
    else 'penulis'
  end
$$;

revoke all on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;
revoke all on function public.peran_saya() from public, anon;
grant execute on function public.peran_saya() to authenticated;

-- 2. Artikel: publik hanya membaca yang terbit, tanpa email penulis dan komentar admin
drop policy if exists allow_select_artikel on public.artikel;
drop policy if exists allow_insert_artikel on public.artikel;
drop policy if exists allow_update_artikel on public.artikel;
drop policy if exists allow_delete_artikel on public.artikel;
alter table public.artikel enable row level security;

revoke all on public.artikel from anon, authenticated;
grant select (idartikel, titleartikel, kontenartikel, gambar_artikel, artikel_status, created_at, update_at)
  on public.artikel to anon;
grant select, insert, update, delete on public.artikel to authenticated;

create policy artikel_baca_terbit on public.artikel for select to anon
  using (artikel_status in ('approved', 'published'));
create policy artikel_baca on public.artikel for select to authenticated
  using (artikel_status in ('approved', 'published')
    or lower(penulisartikel) = (select private.email_saya())
    or (select private.adalah_admin()));
create policy artikel_tulis on public.artikel for insert to authenticated
  with check (lower(penulisartikel) = (select private.email_saya()) and artikel_status = 'pending');
create policy artikel_ubah on public.artikel for update to authenticated
  using ((select private.adalah_admin())
    or (lower(penulisartikel) = (select private.email_saya()) and artikel_status in ('pending', 'rejected')))
  with check ((select private.adalah_admin())
    or (lower(penulisartikel) = (select private.email_saya()) and artikel_status = 'pending'));
create policy artikel_hapus on public.artikel for delete to authenticated
  using (lower(penulisartikel) = (select private.email_saya()) or (select private.adalah_admin()));

-- 3. Profil: hanya pemilik dan admin; kolom role tidak bisa diubah dari browser
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
alter table public.profiles enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (username, full_name, last_login, is_online) on public.profiles to authenticated;

create policy profil_baca on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.adalah_admin()));
create policy profil_ubah on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Profil dibuat otomatis saat akun didaftarkan, karena pendaftar belum punya sesi sebelum konfirmasi email
create or replace function private.buat_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, username, email)
  values (new.id, new.raw_user_meta_data ->> 'username', new.email)
  on conflict (id) do nothing;
  return new;
end
$$;
revoke all on function private.buat_profil() from public, anon, authenticated;
drop trigger if exists buat_profil on auth.users;
create trigger buat_profil after insert on auth.users
  for each row execute function private.buat_profil();

-- 4. Admin: daftar dibaca admin, diubah super admin; kolom password tertutup untuk browser
alter table public.admin enable row level security;
alter table public.admin alter column password set default '';
revoke all on public.admin from anon, authenticated;
grant select (id, username, email, is_super_admin), insert (username, email), update (username, email), delete
  on public.admin to authenticated;

create policy admin_baca on public.admin for select to authenticated
  using ((select private.adalah_admin()));
create policy admin_tambah on public.admin for insert to authenticated
  with check ((select private.adalah_super_admin()));
create policy admin_ubah on public.admin for update to authenticated
  using ((select private.adalah_super_admin())) with check ((select private.adalah_super_admin()));
create policy admin_hapus on public.admin for delete to authenticated
  using ((select private.adalah_super_admin()) and lower(email) <> (select private.email_saya()));

-- 5. Tabel yang tidak dipakai situs: FAQ hanya bisa dibaca, pesan obrolan ditutup
alter table public.faq enable row level security;
revoke all on public.faq from anon, authenticated;
grant select on public.faq to anon, authenticated;
create policy faq_baca on public.faq for select to anon, authenticated using (true);

alter table public.chat_messages enable row level security;
revoke all on public.chat_messages from anon, authenticated;

-- 6. Tempat gambar artikel
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('artikel', 'artikel', true, 2097152, array['image/jpeg', 'image/png', 'image/gif', 'image/webp'])
on conflict (id) do nothing;
create policy gambar_artikel_unggah on storage.objects for insert to authenticated
  with check (bucket_id = 'artikel');
