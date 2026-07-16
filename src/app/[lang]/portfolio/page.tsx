import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Gallery, { type EventItem } from "@/components/Gallery";
import events from "@/data/events.json";
import { altLanguages, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  return {
    title: t.meta.portfolioTitle,
    description: t.meta.portfolioDesc,
    alternates: { languages: altLanguages("/portfolio") },
  };
}

export default async function Portfolio({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);

  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.portfolio.kicker}</p>
          <h1 className="page-title">{t.portfolio.title}</h1>
          <p className="page-intro">{t.portfolio.intro}</p>
        </Reveal>
        <Reveal delay={100}>
          <Gallery events={events as EventItem[]} lang={lang} />
        </Reveal>
      </div>
    </div>
  );
}
