import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);

  return (
    <>
      <section className="hero">
        <div className="container">
          <Reveal>
            <p className="hero-role">{t.home.role}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero-name">
              Filippo <em>Odorico</em>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero-line">{t.home.heroLine}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-cta">
              <Link href={`/${lang}/contatti`} className="btn primary">{t.home.ctaContact}</Link>
              <Link href={`/${lang}/portfolio`} className="btn ghost">{t.home.ctaPortfolio}</Link>
            </div>
          </Reveal>
        </div>
        <span className="hero-scroll" aria-hidden="true" />
      </section>

      <section className="home-strip">
        <div className="container strip-grid">
          <Reveal><h2>{t.home.strip1Title}</h2></Reveal>
          <Reveal delay={100}>
            <div>
              <p>{t.home.strip1Text}</p>
              <Link href={`/${lang}/chi-sono`} className="strip-link">
                {t.home.strip1Link} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-strip">
        <div className="container strip-grid">
          <Reveal><h2>{t.home.strip2Title}</h2></Reveal>
          <Reveal delay={100}>
            <div>
              <p>{t.home.strip2Text}</p>
              <Link href={`/${lang}/disponibilita`} className="strip-link">
                {t.home.strip2Link} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
