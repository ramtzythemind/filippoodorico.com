import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Calendar from "@/components/Calendar";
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
    title: t.meta.availabilityTitle,
    description: t.meta.availabilityDesc,
    alternates: pageAlternates(lang, "/disponibilita"),
    openGraph: pageOpenGraph(lang, "/disponibilita", t.meta.availabilityTitle, t.meta.availabilityDesc),
  };
}

export default async function Disponibilita({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "820px" }}>
        <Reveal>
          <p className="kicker">{t.availability.kicker}</p>
          <h1 className="page-title">{t.availability.title}</h1>
          <p className="page-intro">
            {t.availability.introBefore}
            <Link href={`/${lang}/contatti`} style={{ textDecoration: "underline" }}>
              {t.availability.introLink}
            </Link>
            {t.availability.introAfter}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Calendar lang={lang} />
        </Reveal>
      </div>
    </div>
  );
}
