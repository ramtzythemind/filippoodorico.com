import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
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
    title: t.meta.contactTitle,
    description: t.meta.contactDesc,
    alternates: pageAlternates(lang, "/contatti"),
    openGraph: pageOpenGraph(lang, "/contatti", t.meta.contactTitle, t.meta.contactDesc),
  };
}

export default async function Contatti({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);

  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.contact.kicker}</p>
          <h1 className="page-title">{t.contact.title}</h1>
          <p className="page-intro">{t.contact.intro}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <ul className="contact-list">
              <li>
                <a href="mailto:studio@filippoodorico.com">
                  <span className="c-label">{t.contact.labelEmail}</span>
                  <span className="c-value">odorico.filippo@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+393808641889">
                  <span className="c-label">{t.contact.labelPhone}</span>
                  <span className="c-value">+39 380 864 1889</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/filippo_odorico" target="_blank" rel="noopener noreferrer">
                  <span className="c-label">{t.contact.labelInstagram}</span>
                  <span className="c-value">@filippo_odorico</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <ContactForm lang={lang} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
