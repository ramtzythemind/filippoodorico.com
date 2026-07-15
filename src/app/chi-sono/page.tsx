import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Chi sono",
  description:
    "Fonico esperto su tutta la linea Midas (X Air, MR, M32R, M32) e light designer in formazione su grandMA2/MA3. Freelance per date singole, tour e residenze.",
};

export default function ChiSono() {
  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">Chi sono</p>
          <h1 className="page-title">Suono solido.<br />Luce in crescita.</h1>
        </Reveal>

        <div className="about-grid" style={{ marginTop: "3rem" }}>
          <Reveal>
            <div className="about-text">
              <p>
                Sono un <strong>fonico freelance</strong> e lavoro su eventi live di
                ogni dimensione: dai live club alle grandi produzioni, passando per
                festival, tour e residenze.
              </p>
              <p>
                L&apos;audio è la mia specialità: anni di palchi, soundcheck e mix
                mi hanno dato metodo, orecchio e la calma che serve quando le cose
                vanno veloci. Sulla linea <strong>Midas</strong> mi muovo a occhi
                chiusi, dalle console compatte a quelle da tour.
              </p>
              <p>
                Sulle luci sono un profilo <strong>in evoluzione</strong>: opero con
                sicurezza su console Lampy (LSC) e sto investendo nella formazione su
                grandMA2 e grandMA3. Preferisco dirlo chiaramente: sull&apos;audio
                porto esperienza consolidata, sulle luci porto entusiasmo, studio e
                una crescita costante.
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <article className="skill-block primary">
                <div className="skill-head">
                  <h3>Audio</h3>
                  <span className="skill-tag main">Specialità principale</span>
                </div>
                <p>
                  Fonico FOH e di palco con esperienza consolidata su eventi di ogni
                  scala. Padronanza completa della linea Midas:
                </p>
                <ul className="console-list">
                  <li>Midas M32</li>
                  <li>Midas M32R</li>
                  <li>Midas MR series</li>
                  <li>Midas X Air XR18</li>
                  <li>Midas X Air XR16</li>
                  <li>Midas X Air XR12</li>
                </ul>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="skill-block">
                <div className="skill-head">
                  <h3>Luci</h3>
                  <span className="skill-tag growing">In evoluzione</span>
                </div>
                <p>
                  Light design per live e club, con un percorso di formazione attivo
                  sulle console MA.
                </p>
                <ul className="console-list">
                  <li>Lampy (LSC)</li>
                  <li className="learning">grandMA2 — in formazione</li>
                  <li className="learning">grandMA3 — in formazione</li>
                </ul>
                <p className="legend-note">
                  Il bordo tratteggiato indica le competenze in corso di
                  apprendimento.
                </p>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <div className="availability-note">
                <strong>Freelance.</strong> Disponibile per date singole, tour e
                residenze — <Link href="/disponibilita" style={{ textDecoration: "underline" }}>controlla il calendario</Link>.
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
