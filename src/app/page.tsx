import { existsSync } from "node:fs";
import path from "node:path";
import { CommitField } from "@/components/CommitField";
import { ProfileCard } from "@/components/ProfileCard";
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

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div aria-hidden className="starfield pointer-events-none fixed inset-0" />
      <CommitField activity={activity} />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30" />
      <div className="relative z-10 grid min-h-dvh place-items-center px-4 py-16">
        <ProfileCard photo={findPhoto()} />
      </div>
    </main>
  );
}
