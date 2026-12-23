-- RL10INVEST dedicated Supabase database (project stxrtflzoytebcawgwzw), EU West.
-- Already applied through Supabase administration, 2026-12-23.
-- Do not apply to the existing Lovable Cloud backend (which still handles chat and notifications).
create table public.investor_leads (
 id uuid primary key default gen_random_uuid(),
 nombre text not null check (char_length(btrim(nombre)) between 1 and 100),
 apellidos text not null check (char_length(btrim(apellidos)) between 1 and 100),
 email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 telefono text not null check (char_length(btrim(telefono)) between 5 and 30),
 perfil_inversor text check (char_length(perfil_inversor) <= 1000),
 mensaje text check (char_length(mensaje) <= 2000),
 variant text not null check (variant in ('dossier','contact','owner_asset')),
 accept_nda boolean not null default false,
 accept_privacy boolean not null check (accept_privacy is true),
 created_at timestamptz not null default now(),
 status text not null default 'new' check (status in ('new','contacted','closed')),
 constraint lead_contact_confidentiality check (variant <> 'contact' or accept_nda is true)
);
alter table public.investor_leads enable row level security;
revoke all on public.investor_leads from public, anon, authenticated;
grant insert (nombre,apellidos,email,telefono,perfil_inversor,mensaje,variant,accept_nda,accept_privacy) on public.investor_leads to anon,authenticated;
create policy rl10_submit_leads on public.investor_leads for insert to anon,authenticated with check (accept_privacy is true and status='new');
create index investor_leads_created_idx on public.investor_leads(created_at desc);
alter table public.investor_leads add column origen text not null default '/' check (origen in ('/','/lospatos','/lospatos/inversion','/villa-malaga','/villa-malaga/inversion'));
grant insert (origen) on public.investor_leads to anon,authenticated;
