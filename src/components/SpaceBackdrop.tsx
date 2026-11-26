import Image from "next/image";

/**
 * Full-screen background: Canadarm2 with the Dextre robotic hand reaching out from the
 * ISS over the night side of the Earth (NASA, iss073e0695937, 1 Sep 2025, public domain).
 * Source is 3840×2560; next/image serves the right width for each screen.
 *
 * Dextre sits around x 55%, y 30% of the photo, so on wide screens the card moves to the
 * left (see page.tsx) and the robot stays in view on the right.
 */
export function SpaceBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas">
      <Image
        src="/canadarm.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={80}
        fetchPriority="high"
        draggable={false}
        className="animate-fade-in select-none object-cover object-[58%_35%] lg:object-[50%_40%]"
      />
      {/* Readability: darken behind the card (centre on phones, left on desktop) and the edges. */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,rgb(2_3_8/0.55),rgb(2_3_8/0.35)_60%,rgb(2_3_8/0.75)_100%)] lg:bg-[linear-gradient(90deg,rgb(2_3_8/0.82)_0%,rgb(2_3_8/0.55)_38%,rgb(2_3_8/0.05)_70%,rgb(2_3_8/0.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-canvas/80 to-transparent" />
    </div>
  );
}
