import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let browserClient: SupabaseClient | null = null;

function readEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key || url.includes('YOUR-PROJECT') || key.includes('YOUR-ANON-KEY')) {
    return null;
  }
  return { url, key };
}

/** Anon-key client for server components, route handlers, and server actions. RLS enforces read/write rules. */
export function getServerClient(): SupabaseClient | null {
  const env = readEnv();
  if (!env) return null;
  return createClient(env.url, env.key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
    },
  });
}

/** Singleton browser client for Supabase Auth & Admin CMS operations. */
export function getBrowserClient(): SupabaseClient | null {
  const env = readEnv();
  if (!env) return null;
  if (!browserClient) {
    browserClient = createClient(env.url, env.key);
  }
  return browserClient;
}
