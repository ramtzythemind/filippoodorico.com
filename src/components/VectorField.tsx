"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

/**
 * Visualizzazione di una ricerca k-NN: una nuvola di "embedding" 2D,
 * un punto query che si sposta e i k vicini più prossimi collegati.
 * È esattamente quello che fa la fase 4 di CurveDB, in piccolo.
 */

const W = 520;
const H = 300;
const K = 5;

/** PRNG deterministico: stessi punti su server e client, niente mismatch. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const QUERIES = [
  { x: 150, y: 110 },
  { x: 360, y: 190 },
  { x: 260, y: 80 },
  { x: 120, y: 220 },
];

export default function VectorField() {
  const reduce = useReducedMotion();
  const [qi, setQi] = useState(0);

  // Punti raggruppati in qualche cluster, come veri embedding semantici.
  const points = useMemo(() => {
    const rand = mulberry32(7);
    const centers = [
      [140, 100],
      [370, 180],
      [270, 80],
      [130, 225],
      [420, 70],
    ];
    return Array.from({ length: 90 }, (_, i) => {
      const [cx, cy] = centers[i % centers.length];
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 62;
      return { id: i, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.8 };
    });
  }, []);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setQi((i) => (i + 1) % QUERIES.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const q = QUERIES[qi];
  const nearest = useMemo(
    () =>
      [...points]
        .map((p) => ({ ...p, d: Math.hypot(p.x - q.x, p.y - q.y) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, K),
    [points, q],
  );
  const nearestIds = new Set(nearest.map((p) => p.id));

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="k-nearest-neighbour search over a cloud of embeddings">
        {points.map((p) => (
          <circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={nearestIds.has(p.id) ? 4 : 2.6}
            className="transition-all duration-500"
            fill={nearestIds.has(p.id) ? "#4ef0b0" : "rgba(255,255,255,0.28)"}
          />
        ))}

        {nearest.map((p) => (
          <motion.line
            key={`${qi}-${p.id}`}
            x1={q.x}
            y1={q.y}
            x2={p.x}
            y2={p.y}
            stroke="#4ef0b0"
            strokeOpacity={0.5}
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}

        <motion.g
          animate={{ x: q.x, y: q.y }}
          initial={false}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle r={18} fill="none" stroke="#7aa2ff" strokeOpacity={0.35} />
          <circle r={5} fill="#7aa2ff" />
        </motion.g>
      </svg>

      <div className="mt-3 flex items-center justify-between font-mono text-[0.7rem] text-faint">
        <span>
          <span className="text-sky">●</span> query &nbsp; <span className="text-mint">●</span> top-{K}{" "}
          cosine
        </span>
        <span className="tabular-nums">
          d̄ = {(nearest.reduce((s, p) => s + p.d, 0) / K / 100).toFixed(3)}
        </span>
      </div>
    </div>
  );
}
