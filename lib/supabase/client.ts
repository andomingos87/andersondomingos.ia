import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "./types";

/**
 * Client-side Supabase singleton (Browser).
 * Use em Client Components que precisem ler/escrever do navegador.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
