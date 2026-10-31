"use client";

import { useEffect, useRef } from "react";
import type { Activity, Push } from "@/lib/github";

/**
 * The last year of GitHub contributions drawn as a star chart, in a band below the card
 * so no column ever sits behind it.
 * Each column is a week, each star a contribution. On load a cursor sweeps the year
 * left to right and lights the columns up; then it passes again every so often, and
 * wherever there was a push it leaves a pulse with the repo name.
 */

const INK = [196, 208, 232] as const;
const HOT = [255, 106, 43] as const;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Star tints, from blue-white to warm. Weights keep the field mostly cool and white. */
const STARS = [
  { c: [255, 255, 255], w: 0.34 },
  { c: [214, 228, 255], w: 0.3 },
  { c: [176, 200, 255], w: 0.16 },
  { c: [255, 244, 228], w: 0.12 },
  { c: [255, 214, 168], w: 0.08 },
] as const;

const SPRITE = 11; // css px, glow included
const INTRO_DELAY = 700;
const INTRO_SWEEP = 6500;
const LOOP = 28000; // how often the cursor passes again
const LOOP_SWEEP = 11000;
const POLL = 120_000;

type Week = { start: string; count: number; pushes: Push[] };
type Ring = { x: number; top: number; start: number; label: string };

function weeks(activity: Activity, limit: number): Week[] {
  const out: Week[] = [];
  for (let i = 0; i < activity.days.length; i += 7) {
    const slice = activity.days.slice(i, i + 7);
    out.push({ start: slice[0].date, count: slice.reduce((s, d) => s + d.count, 0), pushes: [] });
  }
  const recent = out.slice(-limit);
  for (const p of activity.pushes) {
    const day = p.at.slice(0, 10);
    for (let i = recent.length - 1; i >= 0; i--) {
      if (recent[i].start <= day) {
        recent[i].pushes.push(p);
        break;
      }
    }
  }
  return recent;
}

const short = (repo: string) => repo.split("/").pop() ?? repo;

function pushLabel(pushes: Push[]) {
  const repos = [...new Set(pushes.map((p) => short(p.repo)))];
  return `${pushes.length} push${pushes.length === 1 ? "" : "es"} · ${repos.slice(0, 2).join(", ")}${repos.length > 2 ? " +" + (repos.length - 2) : ""}`;
}

function weekLabel(start: string) {
  const [, m, d] = start.split("-");
  return `wk ${Number(d)} ${MONTHS[Number(m) - 1]}`;
}

const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Stable pseudo-random in [0, 1) per star, so tints and brightness stay put between frames. */
function hash(a: number, b: number) {
  let h = Math.imul(a * 374761393 + b * 668265263, 1274126177);
  h ^= h >>> 13;
  h = Math.imul(h, 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function pickTint(r: number) {
  let acc = 0;
  for (let i = 0; i < STARS.length; i++) {
    acc += STARS[i].w;
    if (r < acc) return i;
  }
  return 0;
}

/** A soft radial glow with a bright core, rendered once per tint and stamped with drawImage. */
function starSprite(c: readonly number[], dpr: number) {
  const size = Math.ceil(SPRITE * dpr);
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const g = sprite.getContext("2d")!;
  const r = size / 2;
  const glow = g.createRadialGradient(r, r, 0, r, r, r);
  glow.addColorStop(0, rgba(c, 0.95));
  glow.addColorStop(0.14, rgba(c, 0.6));
  glow.addColorStop(0.35, rgba(c, 0.14));
  glow.addColorStop(1, rgba(c, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, size, size);
  g.fillStyle = "rgba(255,255,255,0.95)";
  g.beginPath();
  g.arc(r, r, 0.75 * dpr, 0, Math.PI * 2);
  g.fill();
  return sprite;
}

export function CommitField({ activity }: { activity: Activity }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || activity.days.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mono =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace";

    let data = activity;
    let cols: Week[] = [];
    let w = 0;
    let h = 0;
    // chart geometry
    let left = 0;
    let colW = 0;
    let top = 0;
    let base = 0;
    let pitch = 6;
    let perRow = 1;
    let unit = 1;
    let sprites: HTMLCanvasElement[] = [];
    let spriteDpr = 0;

    // animation state
    let firstPass: number[] = [];
    let lastPass: number[] = [];
    let lastSweepX = -Infinity;
    let rings: Ring[] = [];
    let raf = 0;
    const t0 = performance.now();

    function layout() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (dpr !== spriteDpr) {
        sprites = STARS.map((s) => starSprite(s.c, dpr));
        spriteDpr = dpr;
      }

      const narrow = w < 640;
      cols = weeks(data, narrow ? 26 : 53);
      const margin = narrow ? 20 : Math.min(88, w * 0.06);
      left = margin;
      colW = (w - margin * 2) / cols.length;
      top = 22; // room for the cursor label
      base = h - 44; // room for months and legend
      pitch = narrow ? 5 : 6;

      const rows = Math.max(1, Math.floor((base - top - 8) / pitch));
      const max = Math.max(1, ...cols.map((c) => c.count));
      const maxPerRow = Math.max(1, Math.floor((colW - 4) / pitch));
      perRow = Math.min(maxPerRow, Math.max(1, Math.ceil(max / (rows * 0.8))));
      unit = Math.max(1, Math.ceil(max / (perRow * rows)));

      if (firstPass.length !== cols.length) {
        firstPass = cols.map(() => (reduced ? -1e9 : Infinity));
        lastPass = cols.map(() => -1e9);
      }
    }

    const colX = (i: number) => left + colW * (i + 0.5);

    /** Cursor position, or null while it rests between passes. */
    function sweep(t: number): number | null {
      if (reduced) return null;
      const span = colW * cols.length;
      const intro = (t - INTRO_DELAY) / INTRO_SWEEP;
      if (intro < 0) return null;
      if (intro <= 1) return left + span * easeInOut(intro);
      const cycle = (t - INTRO_DELAY - INTRO_SWEEP) % LOOP;
      const start = LOOP - LOOP_SWEEP;
      if (cycle < start) return null;
      return left + span * easeInOut((cycle - start) / LOOP_SWEEP);
    }

    // y of the top of column i (the baseline if the week is empty)
    function colTop(i: number) {
      return base - Math.ceil(Math.ceil(cols[i].count / unit) / perRow) * pitch;
    }

    function cross(from: number, to: number, t: number) {
      cols.forEach((c, i) => {
        const x = colX(i);
        if (x <= from || x > to) return;
        if (firstPass[i] === Infinity) firstPass[i] = t;
        lastPass[i] = t;
        if (c.pushes.length) rings.push({ x, top: colTop(i), start: t, label: pushLabel(c.pushes) });
      });
    }

    function drawAxes() {
      const right = left + colW * cols.length;
      ctx!.fillStyle = rgba(INK, 0.16);
      ctx!.fillRect(left, base + 6, right - left, 1);

      ctx!.font = `500 9.5px ${mono}`;
      ctx!.textBaseline = "top";
      let lastMonth = "";
      let lastLabelX = -Infinity;
      cols.forEach((c, i) => {
        const x = Math.round(colX(i));
        ctx!.fillStyle = rgba(INK, 0.12);
        ctx!.fillRect(x, base + 7, 1, 3);
        const month = c.start.slice(5, 7);
        if (month !== lastMonth) {
          lastMonth = month;
          if (x - lastLabelX > 34) {
            ctx!.fillStyle = rgba(INK, 0.3);
            ctx!.fillText(MONTHS[Number(month) - 1].toUpperCase(), x, base + 16);
            lastLabelX = x;
          }
        }
        // push marker below the axis
        if (c.pushes.length) {
          ctx!.fillStyle = rgba(HOT, 0.7);
          ctx!.fillRect(x - 1, base + 7, 3, 5);
        }
      });

      ctx!.textAlign = "right";
      ctx!.fillStyle = rgba(INK, 0.26);
      ctx!.fillText(`1 star = ${unit} contribution${unit === 1 ? "" : "s"}`, right, base + 32);
      ctx!.textAlign = "left";
    }

    function drawColumns(t: number) {
      cols.forEach((c, i) => {
        if (firstPass[i] === Infinity || c.count === 0) return;
        const dots = Math.ceil(c.count / unit);
        const grow = reduced ? 1 : easeOut(clamp01((t - firstPass[i]) / 650));
        const visible = Math.ceil(dots * grow);
        // the cursor makes a column flare, then it settles back to starlight
        const heat = reduced ? 0 : Math.exp(-(t - lastPass[i]) / 1100);
        const boost = Math.max(heat, i === cols.length - 1 ? 0.35 : 0);

        const rowW = perRow * pitch;
        const x0 = colX(i) - rowW / 2 + pitch / 2;
        for (let d = 0; d < visible; d++) {
          const row = Math.floor(d / perRow);
          const k = d % perRow;
          const r = hash(i, d);
          const twinkle = reduced ? 1 : 0.82 + 0.18 * Math.sin(t / (900 + r * 1400) + r * 40);
          const size = SPRITE * (0.6 + 0.45 * hash(d, i) + 0.5 * boost);
          ctx!.globalAlpha = Math.min(1, (0.42 + 0.5 * r) * twinkle + 0.5 * boost);
          ctx!.drawImage(
            sprites[pickTint(hash(i * 7 + 3, d))],
            x0 + k * pitch - size / 2,
            base - row * pitch - size / 2,
            size,
            size,
          );
        }
      });
      ctx!.globalAlpha = 1;
    }

    function drawSweep(x: number) {
      const g = ctx!.createLinearGradient(x - 120, 0, x, 0);
      g.addColorStop(0, rgba(HOT, 0));
      g.addColorStop(1, rgba(HOT, 0.05));
      ctx!.fillStyle = g;
      ctx!.fillRect(x - 120, top, 120, base + 6 - top);
      ctx!.fillStyle = rgba(HOT, 0.85);
      ctx!.fillRect(Math.round(x), top, 1, base + 6 - top);

      const i = Math.min(cols.length - 1, Math.max(0, Math.floor((x - left) / colW)));
      const c = cols[i];
      ctx!.font = `500 10px ${mono}`;
      ctx!.textBaseline = "bottom";
      const label = `${weekLabel(c.start).toUpperCase()} · ${c.count}`;
      const flip = x + 10 + ctx!.measureText(label).width > w - 16;
      ctx!.textAlign = flip ? "right" : "left";
      ctx!.fillStyle = rgba(HOT, 0.9);
      ctx!.fillText(label, x + (flip ? -8 : 8), top + 12);
      ctx!.textAlign = "left";
    }

    function drawRings(t: number) {
      rings = rings.filter((r) => t - r.start < 2800);
      ctx!.font = `500 10px ${mono}`;
      ctx!.textBaseline = "bottom";
      for (const r of rings) {
        const p = (t - r.start) / 2800;
        const radius = 6 + easeOut(clamp01(p * 1.6)) * 46;
        ctx!.strokeStyle = rgba(HOT, 0.55 * (1 - clamp01(p * 1.6)));
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.arc(r.x, base + 9, radius, Math.PI, 2 * Math.PI);
        ctx!.stroke();

        const a = p < 0.15 ? p / 0.15 : 1 - clamp01((p - 0.6) / 0.4);
        ctx!.fillStyle = rgba(HOT, 0.9 * a);
        const y = Math.max(top, Math.min(base - 40, r.top - 14));
        ctx!.fillRect(Math.round(r.x), y, 1, base - 6 - y);
        const flip = r.x + 120 > w;
        ctx!.textAlign = flip ? "right" : "left";
        ctx!.fillText(r.label.toUpperCase(), r.x + (flip ? -6 : 6), y + 10);
        ctx!.textAlign = "left";
      }
    }

    function frame(now: number) {
      const t = now - t0;
      ctx!.clearRect(0, 0, w, h);
      const x = sweep(t);
      if (x !== null) {
        cross(lastSweepX, x, t);
        lastSweepX = x;
      } else {
        lastSweepX = -Infinity;
      }
      drawAxes();
      drawColumns(t);
      drawRings(t);
      if (x !== null) drawSweep(x);
      if (!reduced) raf = requestAnimationFrame(frame);
    }

    function start() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    }

    layout();
    start();

    const resize = new ResizeObserver(() => {
      layout();
      if (reduced) start();
    });
    resize.observe(canvas);

    // Every two minutes, check for a new push: if there is one, pulse the latest column.
    const poll = setInterval(async () => {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/activity");
        if (!res.ok) return;
        const next = (await res.json()) as Activity;
        const known = data.pushes[0]?.at ?? "";
        const fresh = next.pushes.filter((p) => p.at > known);
        if (next.days.length === 0) return;
        data = next;
        layout();
        if (fresh.length && !reduced) {
          const i = cols.length - 1;
          const t = performance.now() - t0;
          lastPass[i] = t;
          rings.push({ x: colX(i), top: colTop(i), start: t, label: `new ${pushLabel(fresh)}` });
        }
        if (reduced) start();
      } catch {}
    }, POLL);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(poll);
      resize.disconnect();
    };
  }, [activity]);

  if (activity.days.length === 0) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none relative block h-[clamp(190px,30vh,320px)] w-full shrink-0 animate-fade-in"
    />
  );
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
