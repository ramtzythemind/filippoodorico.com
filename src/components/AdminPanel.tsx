"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase, expandBusyDays, toISODate, type Booking } from "@/lib/supabase";
import { monthGrid } from "./Calendar";

const DOW = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const MONTHS = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre",
];

export default function AdminPanel() {
  const supabase = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  if (!supabase) {
    return (
      <p className="form-msg error">
        Supabase non configurato: imposta NEXT_PUBLIC_SUPABASE_URL e
        NEXT_PUBLIC_SUPABASE_ANON_KEY.
      </p>
    );
  }

  if (!ready) return <p className="cal-status">Carico…</p>;

  return session ? <Dashboard session={session} /> : <Login />;
}

function Login() {
  const supabase = getSupabase()!;
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    if (error) setError("Credenziali non valide.");
    setLoading(false);
  }

  return (
    <div className="admin-wrap">
      <p className="kicker">Area riservata</p>
      <h1 className="page-title">Login</h1>
      <form className="admin-login" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <div>
          <button className="btn primary" disabled={loading}>
            {loading ? "Accesso…" : "Entra"}
          </button>
        </div>
        {error && <p className="form-msg error">{error}</p>}
      </form>
    </div>
  );
}

function Dashboard({ session }: { session: Session }) {
  const supabase = getSupabase()!;
  const today = useMemo(() => new Date(), []);
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [note, setNote] = useState("");
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("bookings")
      .select("id,start_date,end_date,note")
      .order("start_date");
    if (error) setMsg(`Errore di lettura: ${error.message}`);
    else setBookings(data ?? []);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  const busy = useMemo(() => expandBusyDays(bookings), [bookings]);

  /** Trova la prenotazione che contiene un certo giorno. */
  function bookingAt(iso: string): Booking | undefined {
    return bookings.find((b) => b.start_date <= iso && iso <= b.end_date);
  }

  async function addRange(start: string, end: string) {
    const { error } = await supabase.from("bookings").insert({
      start_date: start,
      end_date: end,
      note: note.trim() || null,
    });
    if (error) setMsg(`Errore: ${error.message}`);
    else {
      setMsg(`Occupato dal ${start} al ${end}.`);
      setNote("");
      await load();
    }
  }

  async function removeBooking(id: string) {
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    if (error) setMsg(`Errore: ${error.message}`);
    else await load();
  }

  async function onDayClick(iso: string) {
    setMsg(null);

    // giorno già occupato → click = libera l'intera prenotazione che lo contiene
    const existing = bookingAt(iso);
    if (existing) {
      await removeBooking(existing.id);
      setRangeStart(null);
      return;
    }

    // selezione range: primo click imposta l'inizio, secondo chiude il range
    if (rangeStart === null) {
      setRangeStart(iso);
      return;
    }
    const [start, end] = rangeStart <= iso ? [rangeStart, iso] : [iso, rangeStart];
    setRangeStart(null);
    await addRange(start, end);
  }

  function move(delta: number) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }

  const cells = monthGrid(year, month);
  const todayISO = toISODate(today);
  const upcoming = bookings.filter((b) => b.end_date >= todayISO);

  return (
    <div className="admin-wrap">
      <p className="kicker">Area riservata</p>
      <div className="admin-bar">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Gestione date</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span className="who">{session.user.email}</span>
          <button className="btn ghost" onClick={() => supabase.auth.signOut()}>
            Esci
          </button>
        </div>
      </div>

      <div className="admin-controls">
        <input
          type="text"
          placeholder="Nota opzionale (es. Festival X)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        {rangeStart && (
          <button className="btn ghost" onClick={() => setRangeStart(null)}>
            Annulla selezione ({rangeStart})
          </button>
        )}
      </div>

      <p className="admin-hint">
        Un click su un giorno libero imposta l&apos;inizio, il secondo click chiude
        il periodo (clicca due volte lo stesso giorno per una data singola). Click
        su un giorno occupato → libera l&apos;intera prenotazione.
      </p>

      <div className="calendar">
        <div className="calendar-head">
          <h2>{MONTHS[month]} {year}</h2>
          <div className="cal-nav">
            <button onClick={() => move(-1)} aria-label="Mese precedente">←</button>
            <button onClick={() => move(1)} aria-label="Mese successivo">→</button>
          </div>
        </div>
        <div className="calendar-grid">
          {DOW.map((d) => (
            <span key={d} className="cal-dow">{d}</span>
          ))}
          {cells.map(({ date, inMonth }) => {
            const iso = toISODate(date);
            const classes = [
              "cal-day",
              "selectable",
              inMonth ? "" : "out",
              busy.has(iso) ? "busy" : "",
              iso === todayISO ? "today" : "",
              rangeStart === iso ? "range-start" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <button key={iso} className={classes} onClick={() => onDayClick(iso)}>
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {msg && <p className="form-msg" style={{ marginTop: "1rem" }}>{msg}</p>}

      <ul className="booking-list">
        {upcoming.length === 0 && (
          <li><span className="b-note">Nessuna data futura occupata.</span></li>
        )}
        {upcoming.map((b) => (
          <li key={b.id}>
            <span className="b-dates">
              {b.start_date}
              {b.end_date !== b.start_date && ` → ${b.end_date}`}
            </span>
            <span className="b-note">{b.note ?? "—"}</span>
            <button className="b-delete" onClick={() => removeBooking(b.id)}>
              Rimuovi
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
