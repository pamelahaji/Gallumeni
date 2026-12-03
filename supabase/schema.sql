-- Lista de espera da Gallumeni
-- Rode este arquivo no Supabase: SQL Editor > New query > Run.

create table if not exists public.waitlist (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null check (char_length(nome) between 2 and 120),
  email      text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  perfil     text not null check (perfil in ('artista', 'curador', 'comprador')),
  origem     text not null default 'site',
  aceite_em  timestamptz not null default now(),
  criado_em  timestamptz not null default now()
);

-- Um e-mail só entra uma vez, sem diferenciar maiúsculas de minúsculas.
create unique index if not exists waitlist_email_unico on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- O site (chave pública "anon") só pode INSERIR. Não existe regra de leitura:
-- ninguém consegue listar os e-mails pela chave pública. Você lê pelo painel do Supabase.
drop policy if exists "site pode inserir na lista" on public.waitlist;
create policy "site pode inserir na lista"
  on public.waitlist for insert to anon
  with check (true);

revoke all on public.waitlist from anon;
grant insert on public.waitlist to anon;
