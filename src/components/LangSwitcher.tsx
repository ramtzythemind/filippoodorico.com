"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_NAMES, type Lang } from "@/i18n/config";

/** Memorizza la scelta della lingua (cookie letto dal middleware + flag popup). */
export function rememberLang(lang: Lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem("langChosen", "1");
  } catch {}
}

/** Sostituisce il prefisso lingua nel percorso corrente. */
export function switchLangPath(pathname: string, lang: Lang): string {
  const parts = pathname.split("/");
  parts[1] = lang;
  return parts.join("/") || `/${lang}`;
}

export default function LangSwitcher({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function choose(l: Lang) {
    setOpen(false);
    if (l === lang) return;
    rememberLang(l);
    router.push(switchLangPath(pathname, l));
  }

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        className="lang-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={LOCALE_NAMES[lang]}
      >
        {lang.toUpperCase()}
        <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M2 3.5 5 6.5 8 3.5" />
        </svg>
      </button>
      {open && (
        <ul className="lang-menu" role="listbox" aria-label="Lingua / Language">
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                role="option"
                aria-selected={l === lang}
                className={l === lang ? "current" : ""}
                onClick={() => choose(l)}
              >
                {LOCALE_NAMES[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
