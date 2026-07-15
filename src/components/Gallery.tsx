"use client";

import { useCallback, useEffect, useState } from "react";

export type EventItem = {
  src: string;
  title: string;
  role: "audio" | "luci" | "audio+luci";
  year: number;
  location: string;
};

const ROLE_LABEL: Record<EventItem["role"], string> = {
  audio: "Fonico",
  luci: "Luci",
  "audio+luci": "Fonico + Luci",
};

const FILTERS = [
  { key: "tutti", label: "Tutti" },
  { key: "audio", label: "Audio" },
  { key: "luci", label: "Luci" },
] as const;

export default function Gallery({ events }: { events: EventItem[] }) {
  const [filter, setFilter] = useState<string>("tutti");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = events.filter(
    (e) => filter === "tutti" || e.role === filter || e.role === "audio+luci"
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((i) =>
        i === null ? null : (i + dir + visible.length) % visible.length
      );
    },
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filtra per ruolo">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-btn${filter === f.key ? " active" : ""}`}
            onClick={() => {
              setFilter(f.key);
              setOpenIndex(null);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="masonry">
        {visible.map((ev, i) => (
          <article
            key={ev.src}
            className="event-card"
            onClick={() => setOpenIndex(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpenIndex(i)}
            aria-label={`Apri ${ev.title}`}
          >
            <figure>
              <img src={ev.src} alt={ev.title} loading="lazy" decoding="async" />
            </figure>
            <div className="event-meta">
              <h3>{ev.title}</h3>
              <div className="event-sub">
                <span className="role-badge">{ROLE_LABEL[ev.role]}</span>
                <span>{ev.year}</span>
                <span>{ev.location}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button className="lightbox-close" onClick={close} aria-label="Chiudi">
            ✕
          </button>
          {visible.length > 1 && (
            <>
              <button className="lightbox-nav prev" onClick={() => step(-1)} aria-label="Precedente">
                ←
              </button>
              <button className="lightbox-nav next" onClick={() => step(1)} aria-label="Successiva">
                →
              </button>
            </>
          )}
          <figure>
            <img src={current.src} alt={current.title} />
            <figcaption>
              <strong>{current.title}</strong>
              {ROLE_LABEL[current.role]} · {current.year} · {current.location}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
