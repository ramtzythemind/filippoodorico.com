/**
 * Tutti i contenuti "statici" del sito in un solo posto.
 * I dati GitHub (stelle, repo, linguaggi…) arrivano invece live da
 * `src/lib/github.ts`: qui c'è solo ciò che l'API non può sapere.
 */

export const profile = {
  name: "Filippo Odorico",
  handle: "ramtzythemind",
  role: "Full-stack developer",
  location: "Italy",
  timeZone: "Europe/Rome",
  email: "odorico.filippo@gmail.com",
  site: "https://filippoodorico.com",
  available: true,
  socials: [
    { label: "GitHub", href: "https://github.com/ramtzythemind" },
    { label: "Instagram", href: "https://www.instagram.com/filippo_odorico" },
    { label: "Email", href: "mailto:odorico.filippo@gmail.com" },
  ],
} as const;

export const githubUrl = `https://github.com/${profile.handle}`;

/**
 * Progetti in evidenza. `repo` collega la card ai dati live di GitHub;
 * senza `repo` la card è puramente descrittiva (es. progetti privati).
 */
export type FeaturedProject = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  repo?: string;
  href?: string;
};

export const featured: FeaturedProject[] = [
  {
    slug: "curvdb",
    title: "CurveDB",
    tagline: "Vector storage engine, from scratch",
    description:
      "An embedding database written in Rust with no shortcuts: in-memory store, write-ahead log, crash recovery, on-disk format and similarity search — one phase at a time.",
    tags: ["Rust", "Storage engines", "Vector search", "WAL"],
    repo: "Curvdb",
  },
  {
    slug: "portfolio",
    title: "filippoodorico.com",
    tagline: "This site",
    description:
      "Next.js 16 App Router, React Server Components and Tailwind v4. GitHub data is fetched on the server and revalidated in the background — no client-side API calls, no loading spinners.",
    tags: ["Next.js 16", "RSC", "Tailwind v4", "ISR"],
    href: "https://filippoodorico.com",
  },
];

/** Stack raggruppato per area. Niente percentuali inventate: solo cosa uso. */
export const stack = [
  {
    area: "Frontend",
    note: "Interfaces that feel instant",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "HTML5 / CSS"],
  },
  {
    area: "Backend",
    note: "APIs, data and the glue between them",
    items: ["Node.js", "Python", "PostgreSQL", "Supabase", "REST", "JSON"],
  },
  {
    area: "AI",
    note: "LLMs wired into real products",
    items: ["LLM integration", "Tool calling", "Structured output", "Embeddings", "RAG"],
  },
  {
    area: "Systems",
    note: "Going low-level when it matters",
    items: ["Rust", "C++", "Storage engines", "Profiling"],
  },
] as const;

/** Tecnologie che scorrono nel marquee sotto l'hero. */
export const marquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Rust",
  "Python",
  "C++",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "LLMs",
  "Vercel",
  "Git",
];

export const principles = [
  {
    title: "Ship, then sharpen",
    body: "A working version in front of real users beats a perfect plan. I get to production early and iterate with data, not guesses.",
  },
  {
    title: "Performance is a feature",
    body: "Server-first rendering, tiny bundles, zero layout shift. Fast software feels trustworthy — slow software feels broken.",
  },
  {
    title: "Understand the layer below",
    body: "I build a storage engine in Rust for fun. Knowing how the machine works makes every abstraction on top of it better.",
  },
] as const;
