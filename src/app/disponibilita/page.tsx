import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Calendar from "@/components/Calendar";

export const metadata: Metadata = {
  title: "Disponibilità",
  description:
    "Calendario aggiornato delle mie disponibilità: verifica subito le date libere per il tuo evento, tour o residenza.",
};

export default function Disponibilita() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "820px" }}>
        <Reveal>
          <p className="kicker">Disponibilità</p>
          <h1 className="page-title">Calendario</h1>
          <p className="page-intro">
            I giorni evidenziati sono già impegnati. Per tutte le altre date sono
            disponibile: <Link href="/contatti" style={{ textDecoration: "underline" }}>scrivimi</Link> per
            bloccare la tua.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Calendar />
        </Reveal>
      </div>
    </div>
  );
}
