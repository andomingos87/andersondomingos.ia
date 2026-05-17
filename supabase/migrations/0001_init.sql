-- ============================================================================
-- Anderson Domingos .IA — schema inicial
-- ============================================================================
--
-- Cria:
--   - profiles (estende auth.users com access_tier)
--   - purchases (histórico de pagamentos Mercado Pago)
--   - prompts (conteúdo entregue, segmentado por tier)
--   - trigger handle_new_user → cria profile automaticamente
--   - políticas RLS
--   - buckets de storage (gallery, prompt-previews)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Extensions
-- ----------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Tabela: profiles
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  access_tier text not null default 'free' check (access_tier in ('free','premium')),
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'Perfil de usuário estendendo auth.users com nível de acesso.';

-- ----------------------------------------------------------------------------
-- Tabela: purchases
-- ----------------------------------------------------------------------------
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mp_payment_id text not null unique,
  mp_preference_id text,
  amount numeric(10,2) not null check (amount >= 0),
  status text not null check (status in ('approved','pending','rejected','cancelled','refunded')),
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

create index if not exists purchases_user_id_idx on public.purchases(user_id);
create index if not exists purchases_status_idx on public.purchases(status);

comment on table public.purchases is 'Histórico de compras processadas pelo Mercado Pago.';

-- ----------------------------------------------------------------------------
-- Tabela: prompts
-- ----------------------------------------------------------------------------
create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  tier text not null check (tier in ('free','premium')),
  preview_image_path text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists prompts_tier_idx on public.prompts(tier);
create index if not exists prompts_sort_idx on public.prompts(sort_order);

comment on table public.prompts is 'Prompts entregues ao usuário, filtrados por tier.';

-- ----------------------------------------------------------------------------
-- Trigger: cria profile ao inserir em auth.users
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- RLS: profiles
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Insert é feito apenas pelo trigger (security definer). Sem policy = nada de fora.

-- ----------------------------------------------------------------------------
-- RLS: purchases
-- ----------------------------------------------------------------------------
alter table public.purchases enable row level security;

drop policy if exists "purchases_select_own" on public.purchases;
create policy "purchases_select_own"
  on public.purchases for select
  using (auth.uid() = user_id);

-- Insert/Update só pela service role (sem policy = bloqueado pra anon/authenticated).

-- ----------------------------------------------------------------------------
-- RLS: prompts
-- ----------------------------------------------------------------------------
alter table public.prompts enable row level security;

drop policy if exists "prompts_select_by_tier" on public.prompts;
create policy "prompts_select_by_tier"
  on public.prompts for select
  using (
    tier = 'free'
    or (
      tier = 'premium'
      and exists (
        select 1 from public.profiles
        where profiles.id = auth.uid()
          and profiles.access_tier = 'premium'
      )
    )
  );

-- ----------------------------------------------------------------------------
-- Storage buckets
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('gallery', 'gallery', true),
  ('prompt-previews', 'prompt-previews', true)
on conflict (id) do nothing;

-- Policies de storage: leitura pública nos dois buckets.
drop policy if exists "Public read gallery" on storage.objects;
create policy "Public read gallery"
  on storage.objects for select
  using (bucket_id = 'gallery');

drop policy if exists "Public read prompt-previews" on storage.objects;
create policy "Public read prompt-previews"
  on storage.objects for select
  using (bucket_id = 'prompt-previews');

-- Upload restrito à service role (sem policy = bloqueado).
