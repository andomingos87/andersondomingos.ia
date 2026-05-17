"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import {
  preferenceClient,
  PREMIUM_PRICE,
  PREMIUM_TITLE,
} from "@/lib/mercadopago";

/**
 * Cria uma preference no Mercado Pago e redireciona o usuário
 * pro Checkout Pro.
 *
 * Pré-requisito: usuário autenticado. Se não estiver, manda
 * pro fluxo de signup com `next=/comprar`.
 */
export async function startCheckout(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/?signup=1&next=/comprar");
  }

  const headersList = await headers();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    `https://${headersList.get("host") ?? "localhost:3000"}`;

  const webhookUrl =
    process.env.MP_WEBHOOK_URL ??
    // Preferência: usar Edge Function do Supabase (mais robusto que API route).
    (process.env.NEXT_PUBLIC_SUPABASE_URL
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/mp-webhook`
      : `${siteUrl}/api/mp-webhook`);

  const pref = await preferenceClient().create({
    body: {
      items: [
        {
          id: "premium-access",
          title: PREMIUM_TITLE,
          quantity: 1,
          unit_price: PREMIUM_PRICE,
          currency_id: "BRL",
          category_id: "digital_goods",
        },
      ],
      payer: {
        email: user.email ?? undefined,
      },
      external_reference: user.id,
      back_urls: {
        success: `${siteUrl}/comprar/sucesso`,
        pending: `${siteUrl}/comprar/sucesso?status=pending`,
        failure: `${siteUrl}/comprar?status=failure`,
      },
      auto_return: "approved",
      notification_url: webhookUrl,
      statement_descriptor: "ANDERSON.IA",
      metadata: {
        user_id: user.id,
      },
    },
  });

  const checkoutUrl = pref.init_point ?? pref.sandbox_init_point;
  if (!checkoutUrl) {
    redirect("/comprar?status=error");
  }

  redirect(checkoutUrl);
}
