#!/usr/bin/env node
/**
 * CLI per gestire le date occupate su Supabase.
 *
 * Uso:
 *   node admin.js list
 *   node admin.js add 2026-08-01 2026-08-03 "Festival X"
 *   node admin.js add 2026-08-10                (data singola, senza nota)
 *   node admin.js remove 2026-08-01             (rimuove le prenotazioni che includono quel giorno)
 *   node admin.js remove <id>                   (rimuove per id)
 *
 * Richiede un file .env con SUPABASE_SERVICE_ROLE_KEY e NEXT_PUBLIC_SUPABASE_URL.
 */

import { createClient } from "@supabase/supabase-js";
import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env");
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Config mancante: servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY in .env"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function assertDate(s) {
  if (!DATE_RE.test(s) || isNaN(Date.parse(s))) {
    console.error(`Data non valida: "${s}" (formato richiesto: YYYY-MM-DD)`);
    process.exit(1);
  }
  return s;
}

const [cmd, ...args] = process.argv.slice(2);

async function list() {
  const { data, error } = await supabase
    .from("bookings")
    .select("id,start_date,end_date,note")
    .order("start_date");
  if (error) throw error;
  if (!data.length) {
    console.log("Nessuna prenotazione.");
    return;
  }
  for (const b of data) {
    const range =
      b.start_date === b.end_date ? b.start_date : `${b.start_date} → ${b.end_date}`;
    console.log(`${b.id}  ${range}  ${b.note ?? ""}`);
  }
}

async function add() {
  const start = assertDate(args[0] ?? "");
  // se manca la data di fine, è una data singola
  const end = args[1] && DATE_RE.test(args[1]) ? assertDate(args[1]) : start;
  const note = (args[1] && !DATE_RE.test(args[1]) ? args[1] : args[2]) ?? null;
  if (end < start) {
    console.error("La data di fine è precedente a quella di inizio.");
    process.exit(1);
  }
  const { error } = await supabase
    .from("bookings")
    .insert({ start_date: start, end_date: end, note });
  if (error) throw error;
  console.log(`Occupato: ${start}${end !== start ? ` → ${end}` : ""}${note ? ` (${note})` : ""}`);
}

async function remove() {
  const target = args[0];
  if (!target) {
    console.error("Uso: node admin.js remove <YYYY-MM-DD | id>");
    process.exit(1);
  }
  let query = supabase.from("bookings").delete();
  if (DATE_RE.test(target)) {
    // elimina ogni prenotazione che contiene quel giorno
    query = query.lte("start_date", target).gte("end_date", target);
  } else {
    query = query.eq("id", target);
  }
  const { data, error } = await query.select("id,start_date,end_date");
  if (error) throw error;
  if (!data.length) console.log("Nessuna prenotazione trovata.");
  else data.forEach((b) => console.log(`Rimossa: ${b.start_date} → ${b.end_date} (${b.id})`));
}

const commands = { list, add, remove };

if (!commands[cmd]) {
  console.log("Comandi: list | add <inizio> [fine] [nota] | remove <data|id>");
  process.exit(1);
}

commands[cmd]().catch((e) => {
  console.error("Errore:", e.message ?? e);
  process.exit(1);
});
