// @ts-nocheck — runs in Deno on Supabase Edge, not Node.
//
// Webhook do Mercado Pago.
// Recebe notificações de pagamento, valida assinatura, busca o payment,
// e atualiza o tier do usuário se aprovado.
//
// Deploy:
//   supabase functions deploy mp-webhook --no-verify-jwt
//
// Secrets necessárias:
//   supabase secrets set MP_ACCESS_TOKEN=... MP_WEBHOOK_SECRET=...

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const MP_API = "https://api.mercadopago.com";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare const Deno: any;

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const url = new URL(req.url);
  const rawBody = await req.text();

  // 1. Valida assinatura do MP (HMAC SHA-256).
  //    Docs: https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks
  const signatureHeader = req.headers.get("x-signature");
  const requestId = req.headers.get("x-request-id");
  const dataId =
    url.searchParams.get("data.id") ??
    safeJsonParse(rawBody)?.data?.id ??
    null;

  const secret = Deno.env.get("MP_WEBHOOK_SECRET");
  if (secret && signatureHeader && requestId && dataId) {
    const parts = parseSignature(signatureHeader);
    if (parts.ts && parts.v1) {
      const manifest = `id:${dataId};request-id:${requestId};ts:${parts.ts};`;
      const expected = await hmacSha256Hex(secret, manifest);
      if (expected !== parts.v1) {
        return new Response("Invalid signature", { status: 401 });
      }
    } else {
      return new Response("Invalid signature header", { status: 401 });
    }
  }

  // 2. Lê o body.
  const body = safeJsonParse(rawBody) ?? {};
  const type = body.type ?? body.action ?? "";
  const paymentId = body?.data?.id ?? dataId;

  if (!paymentId || !String(type).includes("payment")) {
    // Não é uma notificação de pagamento — ignora silenciosamente.
    return new Response("Ignored", { status: 200 });
  }

  // 3. Busca detalhes do pagamento na API do MP.
  const mpToken = Deno.env.get("MP_ACCESS_TOKEN");
  if (!mpToken) {
    console.error("MP_ACCESS_TOKEN não setado");
    return new Response("Server misconfigured", { status: 500 });
  }

  const mpRes = await fetch(`${MP_API}/v1/payments/${paymentId}`, {
    headers: { Authorization: `Bearer ${mpToken}` },
  });
  if (!mpRes.ok) {
    console.error("Falha ao buscar payment:", mpRes.status);
    return new Response("Failed to fetch payment", { status: 200 });
  }
  const payment = await mpRes.json();

  const userId = payment.external_reference ?? payment.metadata?.user_id;
  if (!userId) {
    console.error("Sem external_reference no payment", paymentId);
    return new Response("Missing user", { status: 200 });
  }

  // 4. Persiste em purchases + atualiza tier se aprovado.
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } }
  );

  const status: string = payment.status; // approved | pending | rejected | etc.
  const amount: number = Number(payment.transaction_amount ?? 0);

  await supabase.from("purchases").upsert(
    {
      user_id: userId,
      mp_payment_id: String(payment.id),
      mp_preference_id: payment.preference_id ?? null,
      amount,
      status,
      raw_payload: payment,
    },
    { onConflict: "mp_payment_id" }
  );

  if (status === "approved") {
    await supabase
      .from("profiles")
      .update({ access_tier: "premium" })
      .eq("id", userId);
  } else if (status === "refunded" || status === "cancelled") {
    // Política conservadora: rebaixar pra free se reembolso/cancelamento.
    await supabase
      .from("profiles")
      .update({ access_tier: "free" })
      .eq("id", userId);
  }

  return new Response("OK", { status: 200 });
});

function parseSignature(header: string): { ts?: string; v1?: string } {
  const out: { ts?: string; v1?: string } = {};
  header.split(",").forEach((seg) => {
    const [k, v] = seg.trim().split("=");
    if (k === "ts") out.ts = v;
    if (k === "v1") out.v1 = v;
  });
  return out;
}

async function hmacSha256Hex(secret: string, message: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function safeJsonParse(s: string) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
