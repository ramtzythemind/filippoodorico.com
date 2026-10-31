import { profile } from "@/data/profile";

const USER = profile.socials.find((s) => s.id === "github")?.handle.replace(/^@/, "") ?? "RamtzyTheMind";
const TOKEN = process.env.GITHUB_TOKEN;
const REVALIDATE = TOKEN ? 600 : 3600;

export type Day = { date: string; count: number };
export type Push = { repo: string; at: string };
export type Activity = { days: Day[]; total: number; pushes: Push[] };

const EMPTY: Activity = { days: [], total: 0, pushes: [] };

/**
 * Last year's contribution calendar, read from the public profile page
 * (no token needed), plus the latest pushes from the public events.
 * Never throws: if GitHub is down the background stays empty but the site still works.
 */
export async function getActivity(): Promise<Activity> {
  const [calendar, pushes] = await Promise.all([getCalendar(), getPushes()]);
  if (!calendar) return { ...EMPTY, pushes };
  return { ...calendar, pushes };
}

async function getCalendar(): Promise<Omit<Activity, "pushes"> | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { "User-Agent": "filippoodorico.com" },
      next: { revalidate: REVALIDATE, tags: ["github"] },
    });
    if (!res.ok) return null;
    const html = await res.text();

    // Each cell has a date and an id; the contribution count lives in the tooltip linked via `for`.
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const n = m[2].match(/^(\d[\d,]*) contribution/);
      counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
    }

    const days: Day[] = [];
    for (const m of html.matchAll(/<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"/g)) {
      days.push({ date: m[1], count: counts.get(m[2]) ?? 0 });
    }
    if (days.length === 0) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/);
    const total = totalMatch
      ? Number(totalMatch[1].replace(/,/g, ""))
      : days.reduce((sum, d) => sum + d.count, 0);

    return { days, total };
  } catch {
    return null;
  }
}

type GhEvent = { type: string; created_at: string; repo: { name: string } };

async function getPushes(): Promise<Push[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/events/public?per_page=100`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      },
      next: { revalidate: REVALIDATE, tags: ["github"] },
    });
    if (!res.ok) return [];
    const events = (await res.json()) as GhEvent[];
    return events
      .filter((e) => e.type === "PushEvent")
      .map((e) => ({ repo: e.repo.name, at: e.created_at }));
  } catch {
    return [];
  }
}
