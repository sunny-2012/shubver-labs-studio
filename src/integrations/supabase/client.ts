import { createClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

// Publishable (anon) key — safe to expose in the browser. RLS protects the data.
const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  "https://vwalssllcfqpcgaykfrr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ??
  "sb_publishable_0Plj_uew8uN7c9IpgdQdzg_FbDhrQLO";

export const supabase = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  },
);
