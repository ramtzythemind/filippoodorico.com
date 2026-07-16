"use client";

import { useState } from "react";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

/**
 * Form semplice senza backend: compone una mail con i campi compilati
 * e apre il client di posta (mailto). Zero dipendenze, zero spam.
 */
export default function ContactForm({ lang }: { lang: Lang }) {
  const t = getDict(lang).contact;
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${t.mailSubject} — ${data.get("nome")}`);
    const body = encodeURIComponent(
      `${t.formName}: ${data.get("nome")}\n${t.formEmail}: ${data.get("email")}\n\n${data.get("messaggio")}`
    );
    window.location.href = `mailto:odorico.filippo@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="nome">{t.formName}</label>
        <input id="nome" name="nome" type="text" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="email">{t.formEmail}</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="messaggio">{t.formMessage}</label>
        <textarea id="messaggio" name="messaggio" required placeholder={t.formPlaceholder} />
      </div>
      <div>
        <button type="submit" className="btn primary">{t.formSend}</button>
      </div>
      {sent && <p className="form-msg ok">{t.formSent}</p>}
    </form>
  );
}
