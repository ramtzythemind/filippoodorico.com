import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Client Supabase per il browser (chiave anon + RLS).
 * Ritorna null se le variabili d'ambiente non sono configurate,
 * così il sito funziona anche senza Supabase.
 */
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key);
  return client;
}

export type Booking = {
  id: string;
  start_date: string;
  end_date: string;
  note?: string | null;
};

/** Espande le prenotazioni in un Set di giorni "YYYY-MM-DD" occupati. */
export function expandBusyDays(bookings: Pick<Booking, "start_date" | "end_date">[]): Set<string> {
  const busy = new Set<string>();
  for (const b of bookings) {
    const d = new Date(b.start_date + "T00:00:00");
    const end = new Date(b.end_date + "T00:00:00");
    while (d <= end) {
      busy.add(toISODate(d));
      d.setDate(d.getDate() + 1);
    }
  }
  return busy;
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
