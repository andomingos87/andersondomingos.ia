"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  ok?: boolean;
  error?: string;
  email?: string;
};

/**
 * Envia magic link para o email informado.
 * Form-state action — consumido via useActionState no Client.
 */
export async function signInWithMagicLink(
  _prev: AuthState | null,
  formData: FormData
): Promise<AuthState> {
  const raw = formData.get("email");
  const email = typeof raw === "string" ? raw.trim().toLowerCase() : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Informe um email válido." };
  }

  const supabase = await createClient();
  const headersList = await headers();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    `https://${headersList.get("host") ?? "localhost:3000"}`;

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/prompts`,
      shouldCreateUser: true,
    },
  });

  if (error) {
    return { ok: false, error: error.message, email };
  }

  return { ok: true, email };
}

/**
 * Logout — usado pelo botão da área protegida.
 */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
