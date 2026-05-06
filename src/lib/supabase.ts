import { createClient } from '@supabase/supabase-js';

/* Supabase v2+ throws if URL/key are empty — that crashes the whole app (blank screen). */
const PLACEHOLDER_URL = 'https://local-dev-placeholder.supabase.co';
const PLACEHOLDER_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZXYifQ.local-dev-placeholder-key';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || PLACEHOLDER_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || PLACEHOLDER_KEY;

if (
  import.meta.env.DEV &&
  (supabaseUrl === PLACEHOLDER_URL || supabaseAnonKey === PLACEHOLDER_KEY)
) {
  console.warn(
    '[Digital Point] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY missing — using placeholder. Add them to .env for real auth & data.',
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
