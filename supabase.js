import { createClient } from '@supabase/supabase-js';

// Only the PUBLIC anon key belongs in the frontend. Never put the
// service-role key or any translation/API secret here.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If the env vars are missing (e.g. first Vercel deploy), don't crash the page.
export const supabase = url && key
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : {
      auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => {} },
      functions: { invoke: async () => ({ error: new Error('Supabase env vars missing') }) },
      rpc: async () => ({ error: new Error('Supabase env vars missing') }),
    };

export const DISCORD_INVITE = import.meta.env.VITE_DISCORD_INVITE || 'https://discord.gg/jakdf';
