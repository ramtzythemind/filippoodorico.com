import { marquee } from "@/data/profile";

/** Nastro infinito delle tecnologie: la lista è duplicata per il loop continuo. */
export default function Marquee() {
  return (
    <div className="border-y border-line py-6">
      <p className="sr-only">Technologies I work with: {marquee.join(", ")}</p>
      <div aria-hidden="true" className="mask-fade-x overflow-hidden">
        <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((tech, i) => (
            <li
              key={i}
              className="flex items-center gap-12 font-mono text-sm whitespace-nowrap text-faint"
            >
              {tech}
              <span className="text-mint/40">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
