import { MercadoPagoConfig, Preference, Payment } from "mercadopago";

let client: MercadoPagoConfig | null = null;

/**
 * Singleton do SDK Mercado Pago. Lazy-init pra evitar erro
 * em build quando a env var não está disponível.
 */
function getClient(): MercadoPagoConfig {
  if (!client) {
    const accessToken = process.env.MP_ACCESS_TOKEN;
    if (!accessToken) {
      throw new Error(
        "MP_ACCESS_TOKEN não configurado. Veja .env.example."
      );
    }
    client = new MercadoPagoConfig({
      accessToken,
      options: { timeout: 5000 },
    });
  }
  return client;
}

export function preferenceClient() {
  return new Preference(getClient());
}

export function paymentClient() {
  return new Payment(getClient());
}

export const PREMIUM_PRICE = Number(
  process.env.MP_PREMIUM_PRICE_BRL ?? "47.00"
);

export const PREMIUM_TITLE =
  process.env.MP_PREMIUM_TITLE ?? "Acesso completo aos prompts";
