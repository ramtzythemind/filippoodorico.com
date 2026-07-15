import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <Reveal>
            <p className="hero-role">Sound Engineer &amp; Light Designer</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero-name">
              Filippo <em>Odorico</em>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero-line">
              Fonico freelance per eventi live — dal club al grande palco — e
              light designer in continua evoluzione.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-cta">
              <Link href="/contatti" className="btn primary">Contattami</Link>
              <Link href="/portfolio" className="btn ghost">Guarda gli eventi</Link>
            </div>
          </Reveal>
        </div>
        <span className="hero-scroll" aria-hidden="true" />
      </section>

      <section className="home-strip">
        <div className="container strip-grid">
          <Reveal><h2>Audio, prima di tutto.</h2></Reveal>
          <Reveal delay={100}>
            <div>
              <p>
                Il mixer è casa mia: lavoro da anni come fonico su eventi di ogni
                dimensione, con una padronanza completa della linea Midas — dalle
                X Air compatte alle M32 da tour.
              </p>
              <Link href="/chi-sono" className="strip-link">
                Le mie competenze <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-strip">
        <div className="container strip-grid">
          <Reveal><h2>Libero o in data?</h2></Reveal>
          <Reveal delay={100}>
            <div>
              <p>
                Disponibile per date singole, tour e residenze. Controlla il
                calendario aggiornato per vedere subito le date libere.
              </p>
              <Link href="/disponibilita" className="strip-link">
                Vedi la disponibilità <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
