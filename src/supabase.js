import { createClient } from "@supabase/supabase-js";

// Змінні оточення Vite: VITE_SUPABASE_URL / VITE_SUPABASE_KEY (.env).
// 🛡 Безпечний фолбек: якщо env-змінних немає (наприклад, деплой без
// налаштованих змінних на Vercel) — createClient НЕ кидає виняток,
// застосунок продовжує працювати (каталог через Wikipedia API),
// а нотатки/вхід чесно повідомляють про помилку замість білого екрана.
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || "https://placeholder-kartky.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || "demo-fallback-key";

/** Чи справді підключено реальну базу (env задані на момент збірки). */
export const supabaseDostupnyi = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_KEY,
);

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
