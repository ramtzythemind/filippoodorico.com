import CommandMenu from "@/components/CommandMenu";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import OpenSource from "@/components/OpenSource";
import Stack from "@/components/Stack";
import Work from "@/components/Work";
import { featured, profile } from "@/data/profile";
import {
  getContributions,
  getLanguageBreakdown,
  getRepo,
  getRepos,
  getRoadmap,
  getUser,
} from "@/lib/github";

// Pagina statica rigenerata in background (ISR). Il ritmo reale con cui
// vengono riletti i dati GitHub è deciso in src/lib/github.ts (10 min con
// token, 1 h senza): una nuova repo pubblica compare da sola entro quel tempo.
export const revalidate = 600;

/**
 * Pagina unica:
 *   Hero → marquee stack → Selected work → Open source (live) → Stack → Contact
 * Tutti i dati GitHub vengono letti qui, in parallelo, e passati giù come props.
 */
export default async function Home() {
  const engineRepo = featured.find((p) => p.repo)?.repo;

  const [user, repos, curvdb, roadmap, contributions] = await Promise.all([
    getUser(),
    getRepos(),
    engineRepo ? getRepo(engineRepo) : null,
    engineRepo ? getRoadmap(engineRepo) : [],
    getContributions(),
  ]);
  const languages = await getLanguageBreakdown(repos);

  const stars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const nextPhase = roadmap.find((r) => !r.done)?.label.replace(/^Phase \d+\s*[—-]\s*/i, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: profile.site,
    email: `mailto:${profile.email}`,
    sameAs: profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
    knowsAbout: ["Next.js", "React", "TypeScript", "Rust", "Python", "LLM integration"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav stars={stars} />
      <CommandMenu repos={repos.map((r) => ({ name: r.name, url: r.html_url }))} />
      <main>
        <Hero currentlyBuilding={nextPhase} />
        <Marquee />
        <Work curvdb={curvdb} roadmap={roadmap} />
        <OpenSource user={user} repos={repos} languages={languages} contributions={contributions} />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
