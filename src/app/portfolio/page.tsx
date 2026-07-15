import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Gallery, { type EventItem } from "@/components/Gallery";
import events from "@/data/events.json";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Una selezione degli eventi live su cui ho lavorato come fonico e light designer: club, festival, teatri e produzioni.",
};

export default function Portfolio() {
  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">Portfolio</p>
          <h1 className="page-title">Eventi</h1>
          <p className="page-intro">
            Una selezione dei palchi su cui ho lavorato — come fonico, alle luci o
            in entrambi i ruoli.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Gallery events={events as EventItem[]} />
        </Reveal>
      </div>
    </div>
  );
}
