import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  (import.meta.env.MODE === "test" ? "http://localhost:54321" : "");
const supabaseKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  (import.meta.env.MODE === "test" ? "test-anon-key" : "");

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Faltan las variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
