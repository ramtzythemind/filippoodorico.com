import { existsSync } from "node:fs";
import path from "node:path";
import { Hud } from "@/components/Hud";
import { ProfileCard } from "@/components/ProfileCard";
import { SceneLoader } from "@/components/SceneLoader";

/** Prima foto trovata in /public, altrimenti la card mostra le iniziali. */
function findPhoto() {
  const file = ["me.jpg", "me.jpeg", "me.png", "me.webp"].find((f) =>
    existsSync(path.join(process.cwd(), "public", f)),
  );
  return file ? `/${file}` : null;
}

export default function Home() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      <SceneLoader />
      <div aria-hidden className="grid-dots pointer-events-none fixed inset-0" />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30" />
      <Hud />
      <div className="relative z-10 grid min-h-dvh place-items-center px-4 py-16">
        <ProfileCard photo={findPhoto()} />
      </div>
    </main>
  );
}
