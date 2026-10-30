"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: profile.timeZone,
});

// Store minimale: un "tick" al minuto. Lato server restituisce null, così
// l'ora compare solo dopo l'idratazione senza mismatch.
function subscribe(cb: () => void) {
  const t = setInterval(cb, 15_000);
  return () => clearInterval(t);
}
const getSnapshot = () => fmt.format(new Date());
const getServerSnapshot = () => null;

/** Ora locale in Italia: fa capire subito il fuso orario a chi scrive. */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className="flex items-center gap-2">
      <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
      {profile.location} · <span className="tabular-nums">{time ?? "--:--"}</span> local time
    </span>
  );
}
