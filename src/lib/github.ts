import { profile } from "@/data/profile";

/**
 * Client minimale per l'API GitHub, usato solo lato server.
 *
 * - Ogni richiesta è cachata e rivalidata periodicamente (ISR): il sito resta
 *   statico ma le nuove repo compaiono da sole.
 * - `GITHUB_TOKEN` è opzionale. Senza token funziona tutto tranne il grafico
 *   dei contributi (che richiede GraphQL autenticato) e il limite è 60 req/h.
 * - Nessuna funzione lancia eccezioni: se GitHub non risponde il sito si
 *   costruisce comunque, con valori di ripiego.
 */

const API = "https://api.github.com";
const token = process.env.GITHUB_TOKEN;
/**
 * Ogni quanto rileggere GitHub. Con il token (5000 req/h) possiamo
 * permetterci 10 minuti; senza (60 req/h, condivise) restiamo su un'ora.
 * La pagina si rigenera al ritmo della fetch più frequente.
 */
const REVALIDATE = token ? 600 : 3600;

/** Topic GitHub per escludere una repo pubblica dal portfolio. */
export const HIDE_TOPIC = "portfolio-hide";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const isBuild = process.env.NEXT_PHASE === "phase-production-build";

/**
 * GET all'API GitHub. Con `critical` un errore a runtime lancia: così la
 * rigenerazione ISR fallisce e Next continua a servire l'ultima pagina buona,
 * invece di mettere in cache un portfolio vuoto (es. rate limit superato).
 * Durante il build restituisce comunque null, per non bloccare il deploy.
 */
async function gh<T>(path: string, { critical = false } = {}): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers,
      next: { revalidate: REVALIDATE, tags: ["github"] },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}`);
    return (await res.json()) as T;
  } catch (err) {
    if (critical && !isBuild) throw err;
    return null;
  }
}

/* ------------------------------------------------------------------------ */
/* Tipi (solo i campi che usiamo)                                           */
/* ------------------------------------------------------------------------ */

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  created_at: string;
};

export type Repo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  pushed_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
  license: { spdx_id: string } | null;
  /** Calcolato da noi: creata negli ultimi 14 giorni → badge "new". */
  isNew?: boolean;
};

export type RoadmapItem = { label: string; done: boolean };

/* ------------------------------------------------------------------------ */
/* Query                                                                    */
/* ------------------------------------------------------------------------ */

export async function getUser() {
  return gh<GitHubUser>(`/users/${profile.handle}`);
}

/**
 * Tutte le repo pubbliche, dalle più attive. Una nuova repo compare quindi
 * da sola al primo rinnovo della cache. Escluse: fork, archiviate, la repo
 * del README di profilo (`handle/handle`) e quelle col topic `portfolio-hide`.
 */
export async function getRepos(): Promise<Repo[]> {
  const repos: Repo[] = [];
  // Paginazione: 100 per pagina, ci fermiamo alla prima pagina incompleta.
  for (let page = 1; page <= 5; page++) {
    const batch = await gh<Repo[]>(
      `/users/${profile.handle}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
      { critical: true },
    );
    if (!batch) break;
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const now = Date.now();
  return repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        r.name.toLowerCase() !== profile.handle.toLowerCase() &&
        !r.topics?.includes(HIDE_TOPIC),
    )
    .map((r) => ({ ...r, isNew: now - new Date(r.created_at).getTime() < 14 * 86_400_000 }));
}

export async function getRepo(name: string) {
  return gh<Repo>(`/repos/${profile.handle}/${name}`);
}

/**
 * Percentuali per linguaggio su tutte le repo, dalla più grande.
 * Con il token somma i byte reali (una richiesta per repo); senza token
 * conta solo il linguaggio principale di ogni repo, a costo zero, così
 * il numero di repo non consuma il limite di 60 richieste/ora.
 */
export async function getLanguageBreakdown(repos: Repo[]) {
  const all: (Record<string, number> | null)[] = token
    ? await Promise.all(
        repos.map((r) => gh<Record<string, number>>(`/repos/${r.full_name}/languages`)),
      )
    : repos.map((r) => (r.language ? { [r.language]: 1 } : null));

  const totals = new Map<string, number>();
  for (const langs of all) {
    for (const [lang, bytes] of Object.entries(langs ?? {})) {
      totals.set(lang, (totals.get(lang) ?? 0) + bytes);
    }
  }

  const sum = [...totals.values()].reduce((a, b) => a + b, 0);
  if (sum === 0) return [];

  return [...totals.entries()]
    .map(([name, bytes]) => ({ name, percent: (bytes / sum) * 100 }))
    .sort((a, b) => b.percent - a.percent);
}

/**
 * Legge la roadmap dal README della repo: ogni riga `- [x] …` / `- [ ] …`
 * diventa una tappa. Così la barra di avanzamento sul sito si aggiorna da
 * sola quando spunto una fase su GitHub.
 */
export async function getRoadmap(repo: string): Promise<RoadmapItem[]> {
  try {
    const res = await fetch(
      `https://raw.githubusercontent.com/${profile.handle}/${repo}/HEAD/README.md`,
      { next: { revalidate: REVALIDATE, tags: ["github"] } },
    );
    if (!res.ok) return [];
    const md = await res.text();
    return [...md.matchAll(/^\s*[-*]\s+\[( |x|X)\]\s+(.+)$/gm)].map((m) => ({
      done: m[1].toLowerCase() === "x",
      label: m[2].trim(),
    }));
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------------ */
/* Contributi (richiede GITHUB_TOKEN)                                       */
/* ------------------------------------------------------------------------ */

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; weeks: ContributionDay[][] };

const LEVELS: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export async function getContributions(): Promise<Contributions | null> {
  if (!token) return null;

  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }`;

  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { login: profile.handle } }),
      next: { revalidate: REVALIDATE, tags: ["github"] },
    });
    if (!res.ok) return null;

    type Day = { date: string; contributionCount: number; contributionLevel: string };
    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection: {
            contributionCalendar: {
              totalContributions: number;
              weeks: { contributionDays: Day[] }[];
            };
          };
        };
      };
    };

    const cal = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!cal) return null;

    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: LEVELS[d.contributionLevel] ?? 0,
        })),
      ),
    };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------------ */
/* Utility di formattazione                                                 */
/* ------------------------------------------------------------------------ */

/** "3 days ago", "2 months ago"… in inglese, relativo a ora. */
export function timeAgo(iso: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
}

/** Colori ufficiali GitHub per i linguaggi più comuni. */
export const languageColors: Record<string, string> = {
  Rust: "#dea584",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C++": "#f34b7d",
  C: "#555555",
  Go: "#00ADD8",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
  Swift: "#F05138",
};
