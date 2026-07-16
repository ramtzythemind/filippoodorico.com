"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALES, LOCALE_NAMES, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { rememberLang, switchLangPath } from "./LangSwitcher";

/**
 * Popup mostrato solo alla prima visita: propone le quattro lingue,
 * evidenziando quella rilevata dal middleware. La scelta viene salvata
 * (cookie + localStorage) e il popup non ricompare più.
 */
export default function LanguagePopup({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      if (!localStorage.getItem("langChosen")) setShow(true);
    } catch {}
  }, []);

  if (!show) return null;

  const t = getDict(lang);

  function choose(l: Lang) {
    rememberLang(l);
    setShow(false);
    if (l !== lang) router.push(switchLangPath(pathname, l));
  }

  return (
    <div className="lang-popup" role="dialog" aria-modal="true" aria-label={t.langPopup.title}>
      <div className="lang-popup-card">
        <p className="kicker" style={{ marginBottom: "0.75rem" }}>IT · EN · DE · NL</p>
        <h2>{t.langPopup.title}</h2>
        <div className="lang-popup-options">
          {LOCALES.map((l) => (
            <button
              key={l}
              className={`btn${l === lang ? " primary" : " ghost"}`}
              onClick={() => choose(l)}
            >
              {LOCALE_NAMES[l]}
            </button>
          ))}
        </div>
        <p className="lang-popup-note">{t.langPopup.text}</p>
      </div>
    </div>
  );
}
