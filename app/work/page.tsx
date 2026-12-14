import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "../components/Gallery";
import { ArrowIcon, CurlyArrow, Star } from "../components/Icons";
import { CountUp, DropIn, Letters, ScaleIn } from "../components/motion";
import { gallery, studio } from "../data";

export const metadata: Metadata = {
  title: `Work — ${studio.name}`,
  description: `A gallery of social media, branding and print designs by ${studio.firstName}.`,
};

export default function WorkPage() {
  const clientCount = new Set(gallery.map((g) => g.client)).size;
  const stats = [
    { n: gallery.length, label: "designs", color: "var(--color-yellow)" },
    { n: clientCount, label: "brands", color: "var(--color-mint)" },
    { n: 3, label: "years", suffix: "+", color: "var(--color-cyan)" },
  ];

  return (
    <div className="paper-grid px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <header className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex flex-col items-center">
          <p className="font-hand text-2xl sm:text-3xl">the whole collection!</p>
          <CurlyArrow className="mt-1 size-10" />
        </div>
        <ScaleIn from={0.6} delay={0.1} className="mt-4">
          <div className="doodle-box inline-block border-[3px] border-orange px-6 py-1 sm:px-10">
            <Letters
              text="ALL WORK"
              className="display text-7xl leading-[0.95] tracking-tight sm:text-9xl lg:text-[11rem]"
              stagger={0.06}
              delay={0.3}
              y="0.7em"
            />
          </div>
        </ScaleIn>
        <DropIn className="mt-8 max-w-md" rotate={-3} delay={0.6}>
          <span className="note-fold inline-block bg-yellow-soft px-6 py-2.5 text-base font-medium leading-snug shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            Social posts, campaigns and brand identities — tap any design to see it up close. <Star />
          </span>
        </DropIn>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {stats.map((s, i) => (
            <DropIn key={s.label} rotate={[-4, 3, -2][i]} y={-60} damping={10} delay={0.7 + i * 0.12}>
              <div
                className="flex items-baseline gap-2 rounded-2xl border-[3px] border-ink px-5 py-2 shadow-[4px_6px_0_var(--color-ink)]"
                style={{ backgroundColor: s.color }}
              >
                <span className="display text-5xl leading-none">
                  <CountUp to={s.n} />
                  {s.suffix}
                </span>
                <span className="font-hand text-2xl">{s.label}</span>
              </div>
            </DropIn>
          ))}
        </div>
      </header>

      <section className="mt-16" aria-label="Design gallery">
        <Gallery items={gallery} />
      </section>

      <Link href="/#contact" className="group relative mx-auto mt-16 block max-w-4xl">
        <div className="doodle-box flex flex-col items-center gap-2 border-[3px] border-ink bg-yellow px-6 py-14 text-center shadow-[8px_12px_0_var(--color-ink)] transition-transform duration-300 group-hover:-rotate-1">
          <p className="font-hand text-3xl">like what you see?</p>
          <span className="display text-6xl uppercase leading-none tracking-tight sm:text-8xl">Let&apos;s talk</span>
          <span className="mt-3 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-mono text-sm font-bold uppercase tracking-[0.2em] transition-transform group-hover:translate-x-1">
            drop a line <ArrowIcon />
          </span>
        </div>
      </Link>
    </div>
  );
}
