# Filippo Odorico — Portfolio

Sito portfolio per fonico e light designer freelance. Next.js (App Router) +
CSS custom (nessuna component library) + Supabase per il calendario delle
disponibilità.

**Pagine:** Home `/` · Chi sono `/chi-sono` · Portfolio `/portfolio` ·
Disponibilità `/disponibilita` · Contatti `/contatti` · Admin `/admin`
(non linkata, protetta da login).

**Lingue:** il sito è in 4 lingue — italiano, inglese, tedesco, olandese —
con URL prefissati (`/it/...`, `/en/...`, `/de/...`, `/nl/...`). Alla prima
visita un popup propone la scelta (preselezionando la lingua del browser);
poi la preferenza è ricordata (cookie) e si cambia dallo switcher nell'header.
Le traduzioni sono scritte a mano in `src/i18n/dictionaries.ts`: per
correggere un testo modifica quel file (stessa chiave in tutte le lingue).
La pagina admin resta solo in italiano.

---

## Avvio in locale

```bash
npm install
cp .env.example .env    # poi compila i valori (vedi sotto)
npm run dev             # → http://localhost:3000
```

Il sito funziona anche **senza** Supabase configurato: il calendario mostra
semplicemente un avviso finché non colleghi il database.

---

## Configurare Supabase

1. Crea un progetto gratuito su [supabase.com](https://supabase.com).
2. In **Project Settings → API** copia URL e chiavi nel file `.env`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://TUO-PROGETTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...   # solo per lo script CLI, MAI nel browser
```

> ⚠️ `.env` è già in `.gitignore`: non committarlo mai. La service key
> bypassa ogni protezione: tienila solo sul tuo computer.

3. In **SQL Editor** incolla ed esegui questo blocco (tabella + RLS):

```sql
-- Tabella delle date occupate
create table public.bookings (
  id         uuid primary key default gen_random_uuid(),
  start_date date not null,
  end_date   date not null,
  note       text,
  created_at timestamptz not null default now(),
  constraint valid_range check (end_date >= start_date)
);

alter table public.bookings enable row level security;

-- Lettura pubblica (il sito mostra i giorni occupati)...
create policy "lettura pubblica" on public.bookings
  for select using (true);

-- ...ma i visitatori anonimi possono leggere SOLO le date, non le note
revoke select on public.bookings from anon;
grant select (start_date, end_date) on public.bookings to anon;

-- Scrittura riservata agli utenti autenticati (cioè solo il tuo account)
create policy "insert autenticato" on public.bookings
  for insert to authenticated with check (true);
create policy "update autenticato" on public.bookings
  for update to authenticated using (true);
create policy "delete autenticato" on public.bookings
  for delete to authenticated using (true);
```

4. Crea il tuo account admin: **Authentication → Users → Add user** →
   inserisci la tua email e una password robusta. Poi, in
   **Authentication → Sign In / Up**, disattiva le registrazioni
   pubbliche (*Allow new users to sign up* → off), così nessun altro può
   crearsi un account.

---

## Gestire le date occupate

### Modo 1 — Pagina admin (`/admin`)

Vai su `tuosito.vercel.app/admin` (non è linkata da nessuna parte ed è
esclusa dai motori di ricerca) e accedi con l'account creato sopra.

- **Click su un giorno libero** → imposta l'inizio del periodo; il **secondo
  click** chiude il periodo. Per una data singola clicca due volte lo stesso
  giorno.
- **Nota opzionale**: scrivila nel campo in alto *prima* di chiudere il
  periodo (es. "Festival X").
- **Click su un giorno occupato** → libera l'intera prenotazione che lo
  contiene. In fondo c'è anche l'elenco delle date future con il pulsante
  *Rimuovi*.

### Modo 2 — Script CLI da terminale

Lo script `admin.js` usa la **service key** dal file `.env` (mai committato).

```bash
node admin.js list                                  # elenca tutte le prenotazioni
node admin.js add 2026-08-01 2026-08-03 "Festival X" # occupa un periodo con nota
node admin.js add 2026-08-10                         # occupa una data singola
node admin.js add 2026-08-10 "Matrimonio"            # data singola con nota
node admin.js remove 2026-08-01                      # libera le prenotazioni che includono quel giorno
node admin.js remove <id>                            # libera per id (vedi list)
```

---

## Aggiungere foto al portfolio

1. Copia l'immagine in `public/events/` (jpg/png/webp — meglio se ≤ 300 KB,
   larghezza ~1200 px).
2. Aggiungi una voce in `src/data/events.json`:

```json
{
  "src": "/events/nome-foto.jpg",
  "title": "Nome Evento",
  "role": "audio",
  "year": 2026,
  "location": "Città"
}
```

`role` può essere `"audio"`, `"luci"` o `"audio+luci"` — viene mostrato come
badge e usato dai filtri. Fatto: commit + push e Vercel pubblica da solo.

> Alternativa: puoi caricare le foto su **Supabase Storage** (bucket
> pubblico) e mettere l'URL completo nel campo `src` — il resto non cambia.
> La cartella locale resta comunque il modo più semplice.

Le immagini attuali in `public/events/` sono **placeholder**: sostituiscile
con le tue foto reali.

---

## Deploy su Vercel

1. Pubblica il repo su GitHub (verifica che `.env` **non** sia incluso).
2. Su [vercel.com](https://vercel.com) → **Add New Project** → importa il
   repo. Framework rilevato automaticamente (Next.js), nessuna config extra.
3. In **Settings → Environment Variables** aggiungi:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` → l'URL definitivo del sito (per sitemap e Open Graph)

   **Non** inserire mai `SUPABASE_SERVICE_ROLE_KEY` su Vercel: serve solo
   allo script CLI in locale.
4. Deploy. Ogni `git push` successivo pubblica in automatico.

---

## Struttura del progetto

```
admin.js                  → script CLI per gestire le date
src/
  app/
    page.tsx              → Home (hero + strisce)
    chi-sono/             → competenze audio (principale) e luci (in crescita)
    portfolio/            → galleria eventi con filtri e lightbox
    disponibilita/        → calendario pubblico busy/free
    contatti/             → contatti + form mailto
    admin/                → area riservata (login Supabase)
    globals.css           → design system custom (token, light/dark)
    sitemap.ts, robots.ts → SEO
  components/             → Header, Footer, Calendar, Gallery, AdminPanel…
  data/events.json        → elenco foto/eventi del portfolio
  lib/supabase.ts         → client Supabase + utilità date
public/events/            → immagini del portfolio
```

## Da personalizzare

- Numero di telefono e link social in `src/app/contatti/page.tsx` e
  `src/components/Footer.tsx` (ora sono segnaposto).
- Foto reali in `public/events/` + `src/data/events.json`.
- Un'immagine Open Graph (1200×630, `public/og.jpg`) se vuoi l'anteprima
  ricca su WhatsApp/social: aggiungi `images: ["/og.jpg"]` in
  `openGraph` dentro `src/app/layout.tsx`.
