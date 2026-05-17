import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

import type { Database } from "./types";

/**
 * Refresh da sessão no middleware do Next.
 * Atualiza cookies e retorna a response.
 *
 * Deve ser invocado dentro do middleware da raiz (`middleware.ts`).
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Sem credenciais (dev sem .env.local preenchido) — passa direto.
  if (!url || !anonKey) {
    return response;
  }

  const supabase = createServerClient<Database>(
    url,
    anonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: getUser() força refresh do JWT no servidor.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proteção de rota: /prompts requer sessão.
  const pathname = request.nextUrl.pathname;
  if (pathname.startsWith("/prompts") && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.searchParams.set("signup", "1");
    return NextResponse.redirect(url);
  }

  return response;
}
