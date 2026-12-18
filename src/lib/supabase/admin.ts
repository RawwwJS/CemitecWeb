import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}`);
  }
  return value;
}

/**
 * Cliente Supabase con la service role key (omite RLS).
 * Solo debe usarse en código de servidor: Server Actions, Route Handlers
 * y Server Components. `server-only` hace fallar el build si se importa
 * desde un Client Component.
 */
export const supabaseAdmin: SupabaseClient = createClient(
  requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
  requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);
