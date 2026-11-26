import { existsSync } from "node:fs";
import path from "node:path";
import { GitHubActivity } from "@/components/GitHubActivity";
import { ProfileCard } from "@/components/ProfileCard";
import { SpaceBackdrop } from "@/components/SpaceBackdrop";
import { profile } from "@/data/profile";
import { getActivity } from "@/lib/github";

/** First photo found in /public, otherwise the card shows the initials. */
function findPhoto() {
  const file = ["me.jpg", "me.jpeg", "me.png", "me.webp"].find((f) =>
    existsSync(path.join(process.cwd(), "public", f)),
  );
  return file ? `/${file}` : null;
}

export default async function Home() {
  const activity = await getActivity();
  const photo = findPhoto();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.site,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    ...(photo ? { image: new URL(photo, profile.site).href } : {}),
    address: { "@type": "PostalAddress", addressCountry: "IT" },
    worksFor: { "@type": "Organization", name: "VDX Technologies", url: "https://vdxtechnologies.com" },
    sameAs: profile.socials.filter((s) => s.id !== "vdx").map((s) => s.href),
  };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SpaceBackdrop />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30" />

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:mx-0 lg:ml-[max(4rem,8vw)] lg:items-start">
        <ProfileCard photo={photo} />
        <GitHubActivity activity={activity} />
      </div>
    </main>
  );
}
