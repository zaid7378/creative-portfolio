import { experience as xp, studio } from "../data";
import { CurlyArrow, Star } from "./Icons";
import { CountUp, DropIn, FadeUp, Letters, ScaleIn, SnapDrag } from "./motion";

const noteColors = [
  "var(--color-yellow-soft)",
  "var(--color-mint)",
  "var(--color-cyan)",
  "var(--color-pink-soft)",
];
const noteTilts = [-3, 2, -2, 3];
const chipColors = ["var(--color-yellow)", "var(--color-magenta)", "var(--color-green)", "var(--color-blue)"];

/** Hanging employee ID badge on a lanyard — it swings, and you can drag it (it springs back). */
function IdBadge() {
  return (
    <div className="swing flex flex-col items-center">
      {/* lanyard strap */}
      <div className="relative h-36 w-7 bg-blue sm:h-44">
        <span className="absolute inset-y-0 left-1 border-l-2 border-dashed border-white/50" />
        <span className="absolute inset-y-0 right-1 border-r-2 border-dashed border-white/50" />
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white [writing-mode:vertical-rl]">
          {xp.company} • {xp.company}
        </span>
      </div>
      {/* metal clip */}
      <div className="h-5 w-12 rounded-b-md border-2 border-ink bg-chrome" />
      <div className="h-4 w-3 border-x-2 border-ink bg-chrome" />

      <SnapDrag>
        <div className="relative w-72 overflow-hidden rounded-2xl border-[3px] border-ink bg-white shadow-[8px_12px_0_var(--color-ink)]">
          {/* punch hole */}
          <span className="absolute left-1/2 top-3 z-10 h-2.5 w-14 -translate-x-1/2 rounded-full border-2 border-ink bg-surface" />
          {/* header */}
          <div className="bg-yellow px-5 pb-4 pt-9 text-center">
            <p className="display text-5xl uppercase leading-none tracking-tight">{xp.company}</p>
            <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.3em]">
              {xp.country} · Staff ID
            </p>
          </div>
          {/* body */}
          <div className="paper-grid flex flex-col items-center px-5 pb-5 pt-5">
            <span className="display grid size-24 place-items-center rounded-full border-[3px] border-ink bg-orange text-6xl leading-none">
              H
            </span>
            <p className="mt-3 text-2xl font-semibold">{studio.firstName}</p>
            <p className="font-hand text-2xl leading-tight text-blue">{xp.role}</p>
            <div className="mt-4 grid w-full grid-cols-2 border-t-2 border-dashed border-ink/30 pt-3 text-left font-mono text-[11px] font-bold uppercase tracking-widest">
              <span className="text-ink/50">Since</span>
              <span className="text-right">{xp.since}</span>
              <span className="text-ink/50">Status</span>
              <span className="text-right text-green">● Active</span>
            </div>
            {/* barcode */}
            <span
              aria-hidden
              className="mt-4 block h-10 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, var(--color-ink) 0 2px, transparent 2px 4px, var(--color-ink) 4px 7px, transparent 7px 9px, var(--color-ink) 9px 10px, transparent 10px 13px)",
              }}
            />
          </div>
          {/* hello sticker */}
          <span className="absolute -right-1 top-28 rotate-12 rounded-full border-[3px] border-white bg-magenta px-3 py-1 font-hand text-xl text-white shadow-[0_4px_10px_rgba(25,21,16,0.25)]">
            hi! 👋
          </span>
        </div>
      </SnapDrag>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="paper-grid relative scroll-mt-24 overflow-hidden px-4 pb-24 pt-10 sm:pt-16">
      {/* heading */}
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex flex-col items-center">
          <p className="font-hand text-2xl sm:text-3xl">where I work!</p>
          <CurlyArrow className="mt-1 size-10" />
        </div>
        <span className="mt-6 block">
          <Letters
            text="EXPERIENCE"
            className="display text-6xl leading-[0.92] tracking-tight sm:text-8xl lg:text-9xl"
          />
        </span>
      </div>

      <div className="mx-auto mt-6 grid max-w-6xl items-start gap-14 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* badge — drops in from above on its lanyard */}
        <DropIn y={-160} rotate={0} damping={9} className="-mt-2 flex justify-center">
          <IdBadge />
        </DropIn>

        {/* details */}
        <div className="flex flex-col items-center text-center lg:items-start lg:pt-24 lg:text-left">
          <ScaleIn from={0.6}>
            <div className="doodle-box relative inline-flex items-center gap-4 border-[3px] border-blue px-8 py-2">
              <span className="display text-[8rem] leading-none tracking-tight sm:text-[10rem]">
                <CountUp to={xp.years} />
                <span className="text-orange">+</span>
              </span>
              <span className="max-w-36 text-left font-hand text-3xl leading-tight">
                years as a {xp.role.toLowerCase()}
              </span>
            </div>
          </ScaleIn>

          <FadeUp className="mt-8">
            <p className="max-w-xl text-xl leading-relaxed sm:text-2xl">
              {xp.intro.split(xp.company)[0]}
              <span className="relative inline-block font-semibold">
                <span className="absolute inset-x-[-4px] bottom-0.5 -z-0 h-3 -rotate-1 bg-yellow" aria-hidden />
                <span className="relative">{xp.company}</span>
              </span>
              {xp.intro.split(xp.company).slice(1).join(xp.company)} <Star />
            </p>
          </FadeUp>

          <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/60">
            what I do there
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3 lg:justify-start">
            {xp.work.map((w, i) => (
              <ScaleIn key={w} delay={0.1 + i * 0.08}>
                <span
                  style={{ backgroundColor: chipColors[i % chipColors.length] }}
                  className={`inline-flex h-12 items-center px-5 text-lg font-semibold ${
                    i % 2 ? "rough-c" : "rough-a"
                  } ${i === 0 ? "text-ink" : "text-white"}`}
                >
                  {w}
                </span>
              </ScaleIn>
            ))}
          </div>
        </div>
      </div>

      {/* timeline */}
      <div className="relative mx-auto mt-24 max-w-6xl">
        <svg
          aria-hidden
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="absolute left-0 top-9 hidden h-14 w-full text-ink/60 lg:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 10"
          strokeLinecap="round"
        >
          <path d="M20 30 C 200 0, 350 60, 600 30 S 1000 0, 1180 30" />
        </svg>
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {xp.timeline.map((t, i) => (
            <li key={t.year} className="flex flex-col items-center">
              <ScaleIn delay={0.1 + i * 0.12}>
                <span
                  className={`display relative z-10 grid size-20 place-items-center rounded-full border-[3px] border-ink text-3xl leading-none ${
                    i === xp.timeline.length - 1 ? "bg-orange" : "bg-white"
                  }`}
                >
                  {t.year}
                </span>
              </ScaleIn>
              <DropIn rotate={noteTilts[i % noteTilts.length]} delay={0.2 + i * 0.12} className="mt-6 w-full max-w-64">
                <div
                  className="note-fold relative p-5 pt-7 text-center shadow-[2px_6px_18px_rgba(17,18,18,0.22)]"
                  style={{ backgroundColor: noteColors[i % noteColors.length] }}
                >
                  <span className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
                  <p className="font-hand text-3xl leading-none">{t.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{t.text}</p>
                </div>
              </DropIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
