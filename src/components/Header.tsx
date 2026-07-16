"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LangSwitcher from "./LangSwitcher";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = getDict(lang);

  const links = [
    { href: `/${lang}`, label: t.nav.home },
    { href: `/${lang}/chi-sono`, label: t.nav.about },
    { href: `/${lang}/portfolio`, label: t.nav.portfolio },
    { href: `/${lang}/disponibilita`, label: t.nav.availability },
    { href: `/${lang}/contatti`, label: t.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container">
        <Link href={`/${lang}`} className="logo" onClick={() => setOpen(false)}>
          Filippo Odorico<span>.</span>
        </Link>

        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Menu">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              aria-current={pathname === l.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <LangSwitcher lang={lang} />
          <ThemeToggle />
          <button
            className="nav-burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}
