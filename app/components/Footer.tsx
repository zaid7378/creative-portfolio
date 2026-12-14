import Link from "next/link";
import { studio } from "../data";
import { Squiggle } from "./Icons";
import { SocialButtons } from "./Nav";

export default function Footer() {
  return (
    <footer className="paper-grid relative">
      <Squiggle className="h-6 w-full text-ink" />
      <div className="px-4 pb-10 pt-6 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="display text-6xl uppercase leading-none tracking-tight sm:text-8xl">{studio.name}</p>
            <p className="mt-4 inline-flex items-center gap-2.5 font-mono text-sm font-bold uppercase tracking-[0.2em]">
              <span className="size-3 rounded-full bg-blue" />
              {studio.role}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav className="flex flex-wrap gap-1">
              {[
                ["/#about", "About"],
                ["/#experience", "Experience"],
                ["/work", "Work"],
                ["/#contact", "Contact"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="px-3.5 py-2 font-mono text-sm font-bold uppercase tracking-widest transition-colors hover:bg-blue hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="flex gap-3">
              <SocialButtons size="size-11" />
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 text-sm text-ink/70 sm:flex-row">
          <span>
            © {studio.year} {studio.name}
          </span>
          <span className="rounded-full bg-chrome px-3.5 py-2 font-mono font-bold uppercase tracking-wide text-ink">
            ✦ Designed with love
          </span>
        </div>
      </div>
    </footer>
  );
}
