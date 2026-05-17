import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Callback do magic link / OTP — troca o `code` por sessão e redireciona.
 *
 * Fluxo PKCE: Supabase manda email com link tipo
 *   https://<site>/auth/callback?code=xxx&next=/prompts
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/prompts";

  if (!code) {
    return NextResponse.redirect(`${origin}/?auth_error=missing_code`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      `${origin}/?auth_error=${encodeURIComponent(error.message)}`
    );
  }

  // Garante que `next` é um path interno seguro.
  const safeNext = next.startsWith("/") ? next : "/prompts";
  return NextResponse.redirect(`${origin}${safeNext}`);
}
