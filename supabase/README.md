# Supabase — Anderson Domingos .IA

Configuração do projeto Supabase: schema, RLS, storage e Edge Function do Mercado Pago.

## Setup local (dev)

```bash
# 1. Instalar CLI
brew install supabase/tap/supabase

# 2. Login (uma vez)
supabase login

# 3. Subir Postgres + Studio locais
supabase start

# 4. Aplicar migrations + seed
supabase db reset
```

Studio local: http://localhost:54323

## Linkar com projeto remoto

```bash
# Crie um projeto em https://supabase.com/dashboard
supabase link --project-ref <project-ref>

# Aplicar migrations no remoto
supabase db push
```

## Variáveis de ambiente (.env.local)

Pegue em **Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

## Schema

| Tabela | Conteúdo |
|---|---|
| `profiles` | estende `auth.users` com `access_tier` (`free` \| `premium`) |
| `purchases` | histórico de pagamentos Mercado Pago |
| `prompts` | prompts entregues por tier |

Trigger `on_auth_user_created` cria `profile` automaticamente ao signup.

## RLS

- `profiles`: SELECT/UPDATE só do próprio `id`.
- `purchases`: SELECT só do próprio `user_id`. Insert/update via service_role.
- `prompts`: SELECT condicional — `free` vê só `tier='free'`; `premium` vê tudo.

## Storage

| Bucket | Público | Conteúdo |
|---|---|---|
| `gallery` | sim | Hero, prova visual, OG image |
| `prompt-previews` | sim | Imagens-exemplo dos prompts |

Upload restrito à service_role.

## Edge Function `mp-webhook`

Deploy:
```bash
supabase functions deploy mp-webhook --no-verify-jwt
```

Secrets:
```bash
supabase secrets set \
  MP_ACCESS_TOKEN=... \
  MP_WEBHOOK_SECRET=...
```

URL final:
```
https://<ref>.supabase.co/functions/v1/mp-webhook
```

Registre essa URL como notification_url no painel do Mercado Pago.
