import { principles, stack } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, string> = {
  Frontend: "</>",
  Backend: "{ }",
  AI: "AI",
  Systems: "0x",
};

export default function Stack() {
  return (
    <section id="stack" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          kicker="Stack"
          title="From pixels to bytes on disk."
          intro="I'm most at home in the TypeScript ecosystem, but I pick tools for the problem — not the other way around."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group, i) => (
            <Reveal key={group.area} delay={i * 0.06} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-line-strong">
                <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-raised font-mono text-sm text-mint transition-colors group-hover:border-mint/40">
                  {icons[group.area]}
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{group.area}</h3>
                <p className="mt-1 text-sm text-muted">{group.note}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[0.72rem] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Come lavoro */}
        <div className="mt-24 grid gap-10 border-t border-line pt-14 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <p className="font-mono text-xs text-mint">0{i + 1}</p>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
