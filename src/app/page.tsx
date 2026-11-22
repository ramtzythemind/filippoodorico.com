import { existsSync } from "node:fs";
import path from "node:path";
import { CommitField } from "@/components/CommitField";
import { EarthHorizon } from "@/components/EarthHorizon";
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
    <main className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <EarthHorizon />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30" />

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 pb-[18vh] pt-8 sm:px-6 sm:pb-[22vh] sm:pt-12 md:pb-[24vh] lg:pt-16">
        <ProfileCard photo={findPhoto()} />
      </div>

      <div className="relative z-10 w-full">
        <CommitField activity={activity} />
      </div>
    </main>
  );
}
