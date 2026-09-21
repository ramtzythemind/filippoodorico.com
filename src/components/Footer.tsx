import { profile } from "@/data/profile";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-2 font-mono text-xs text-faint sm:flex-row sm:items-center sm:gap-6">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <LocalTime />
          <span className="hidden sm:inline">Built with Next.js · Tailwind · Motion</span>
        </div>

        <nav className="flex gap-6">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
