import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { pageAlternates, pageOpenGraph, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  return {
    title: t.meta.aboutTitle,
    description: t.meta.aboutDesc,
    alternates: pageAlternates(lang, "/chi-sono"),
    openGraph: pageOpenGraph(lang, "/chi-sono", t.meta.aboutTitle, t.meta.aboutDesc),
  };
}

export default async function ChiSono({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);

  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.about.kicker}</p>
          <h1 className="page-title">
            {t.about.title[0]}<br />{t.about.title[1]}
          </h1>
        </Reveal>

        <div className="about-grid" style={{ marginTop: "3rem" }}>
          <Reveal>
            <div className="about-text">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <article className="skill-block primary">
                <div className="skill-head">
                  <h3>{t.about.audioTitle}</h3>
                  <span className="skill-tag main">{t.about.audioTag}</span>
                </div>
                <p>{t.about.audioText}</p>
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
                  <h3>{t.about.lightTitle}</h3>
                  <span className="skill-tag growing">{t.about.lightTag}</span>
                </div>
                <p>{t.about.lightText}</p>
                <ul className="console-list">
                  <li>Lampy (LSC)</li>
                  <li className="learning">grandMA2 — {t.about.learning}</li>
                  <li className="learning">grandMA3 — {t.about.learning}</li>
                </ul>
                <p className="legend-note">{t.about.legendNote}</p>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <div className="availability-note">
                <strong>{t.about.availStrong}</strong> {t.about.availText}
                <Link href={`/${lang}/disponibilita`} style={{ textDecoration: "underline" }}>
                  {t.about.availLink}
                </Link>.
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
