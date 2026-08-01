import { createClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  "https://vwalssllcfqpcgaykfrr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ??
  "sb_publishable_0Plj_uew8uN7c9IpgdQdzg_FbDhrQLO";

/**
 * Anonymous-only client for public forms.
 *
 * The main client persists the admin session, so once an admin signs in every
 * request is sent as the `authenticated` role — which has no INSERT policy on
 * business_discovery, producing a 403. This client never stores or attaches a
 * session, so it always hits PostgREST as `anon`.
 */
export const supabasePublic = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storageKey: "sb-public-anon-noop",
    },
  },
);
