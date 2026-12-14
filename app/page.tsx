import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import Experience from "./components/Experience";
import Splash from "./components/Splash";
import { ArrowIcon, ArrowUpRight, CurlyArrow, FolderIcon, Smiley, Squiggle, Star } from "./components/Icons";
import { DropIn, FadeUp, Float, LensArea, Letters, ScaleIn, ScrollWords, Words } from "./components/motion";
import { cardThemes, clients, gallery, projects, skills, studio } from "./data";

/* ---------- small building blocks ---------- */

function Pill({ text, color }: { text: string; color: string }) {
  return (
    <span
      style={{ backgroundColor: color }}
      className="inline-block rounded-full border-[3px] border-white px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-[0_4px_10px_rgba(25,21,16,0.25)]"
    >
      {text}
    </span>
  );
}

function HandLabel({ text, color, size = "text-2xl" }: { text: string; color: string; size?: string }) {
  return (
    <span className="relative inline-block">
      <span
        style={{ backgroundColor: color }}
        className={`inline-block px-4 py-2 font-hand leading-snug text-ink shadow-[2px_3px_8px_rgba(17,18,18,0.18)] ${size}`}
      >
        {text}
      </span>
      <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-3 bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
    </span>
  );
}

function Polaroid({ src, caption, className = "" }: { src: string; caption: string; className?: string }) {
  return (
    <figure className={`relative inline-block bg-white p-2 pb-1 shadow-[0_6px_18px_rgba(17,18,18,0.22)] ${className}`}>
      <span className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-cyan/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
      <span className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-yellow-soft/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image src={src} alt="" fill sizes="256px" draggable={false} className="pointer-events-none object-cover" />
      </div>
      <figcaption className="mt-1 text-center font-hand text-lg leading-tight text-ink/70">{caption}</figcaption>
    </figure>
  );
}

function Avatar({ src, rotate }: { src: string; rotate: string }) {
  return (
    <span className={`flex size-20 items-center justify-center rounded-full bg-orange p-1.5 ${rotate}`}>
      <span className="relative h-full w-full overflow-hidden rounded-full">
        <Image src={src} alt="" fill sizes="80px" className="object-cover object-[50%_35%]" />
      </span>
    </span>
  );
}

function HandHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <p className="font-hand text-2xl sm:text-3xl">{children}</p>
      <CurlyArrow className="mt-1 size-10 text-ink" />
    </div>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const raw = studio.statement.split(" ");
  const statementWords = raw.map((w, i) => {
    const starred = w.endsWith("*");
    const text = starred ? w.slice(0, -1) : w;
    return (
      <Fragment key={i}>
        {text}
        {starred && (
          <>
            {" "}
            <Star />
          </>
        )}
        {i === raw.length - 1 && (
          <>
            {" "}
            <Smiley className="inline-block size-[0.8em] align-[-0.1em]" />
          </>
        )}
      </Fragment>
    );
  });

  return (
    <section className="paper-grid relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden px-4 pb-12 pt-4 sm:pb-16">
      {/* floating avatars (desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Float className="absolute left-[12%] top-[52%]" delay={0.3}>
          <Avatar src="/work/pawfect.png" rotate="-rotate-6" />
        </Float>
        <Float className="absolute right-[12%] top-[56%]" delay={1.1}>
          <Avatar src="/work/jbl-boombox-4.png" rotate="rotate-6" />
        </Float>
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center pt-1 text-center sm:pt-2">
        <LensArea className="flex w-full flex-col items-center">
          <div className="flex flex-col items-center">
            <p className="font-hand text-2xl sm:text-3xl">my name is</p>
            <CurlyArrow className="mt-1 size-9 text-ink" />
          </div>

          {/* mobile notes */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">
            <DropIn rotate={-4} delay={2}>
              <Pill text={studio.notes[0]} color="var(--color-mint)" />
            </DropIn>
            <DropIn rotate={4} delay={2.1}>
              <Pill text={studio.notes[1]} color="var(--color-yellow-soft)" />
            </DropIn>
          </div>

          <div className="relative mt-5">
            <ScaleIn from={0.55} delay={1.7}>
              <div className="doodle-box relative inline-block border-[3px] border-orange px-5 py-1 sm:px-10 sm:py-2">
                <Letters
                  text={studio.firstName.toUpperCase()}
                  className="display text-[24vw] leading-[0.95] tracking-tight sm:text-9xl lg:text-[12rem]"
                  stagger={0.06}
                  delay={1.95}
                  y="0.7em"
                />
              </div>
            </ScaleIn>

            {/* desktop stickers around the name — drag them around! */}
            <div className="pointer-events-none absolute -inset-x-24 -inset-y-6 hidden lg:block">
              <div className="pointer-events-auto absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
                <DropIn rotate={-8} delay={2.2} draggable>
                  <Pill text={studio.notes[0]} color="var(--color-mint)" />
                </DropIn>
              </div>
              <div className="pointer-events-auto absolute right-0 top-0 -translate-y-1/2 translate-x-1/2">
                <DropIn rotate={7} delay={2.3} draggable>
                  <Pill text={studio.notes[1]} color="var(--color-yellow-soft)" />
                </DropIn>
              </div>
              <div className="pointer-events-auto absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2">
                <DropIn y={-140} rotate={-4} damping={8} delay={2} draggable>
                  <HandLabel text={studio.role} color="var(--color-yellow)" />
                </DropIn>
              </div>
              <div className="pointer-events-auto absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2">
                <DropIn y={-140} rotate={2} damping={8} delay={2.15} draggable>
                  <HandLabel text={studio.location} color="var(--color-mint)" />
                </DropIn>
              </div>
            </div>
          </div>

          <p className="mt-6 inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] sm:text-sm">
            <span className="size-3 rounded-full bg-blue" />
            {studio.availability}
          </p>
        </LensArea>

        {/* mobile labels */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:hidden">
          <DropIn y={-90} rotate={-3} damping={9} delay={2}>
            <HandLabel text={studio.role} color="var(--color-yellow)" size="text-xl sm:text-2xl" />
          </DropIn>
          <DropIn y={-90} rotate={2} damping={9} delay={2.15}>
            <HandLabel text={studio.location} color="var(--color-mint)" size="text-xl sm:text-2xl" />
          </DropIn>
        </div>

        <h1 className="mt-10 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:mt-14 sm:text-6xl">
          <Words delay={2.3}>{statementWords}</Words>
        </h1>

        <FadeUp delay={2.6}>
          <Link
            href="/#contact"
            className="group/cta relative mt-9 inline-flex items-center gap-3 border-2 border-ink bg-ink py-2.5 pl-2.5 pr-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-transparent hover:text-ink"
          >
            <span className="flex size-9 items-center justify-center bg-blue text-ink transition-colors duration-200 group-hover/cta:bg-magenta group-hover/cta:text-blue">
              <ArrowUpRight />
            </span>
            Contact me
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}

function About() {
  const words = studio.bio.split(/\s+/);
  return (
    <section id="about" className="paper-grid relative scroll-mt-24 px-4 pb-20 sm:pb-28">
      <Squiggle className="mb-6 h-5 w-full text-ink/80" />
      <p className="pl-[8%] font-hand text-2xl sm:text-3xl">about me!</p>

      {/* desktop polaroids — draggable */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <DropIn className="absolute left-[3%] top-[36%] w-56 xl:left-[5%] xl:w-64" rotate={-7} draggable>
          <span className="pointer-events-auto block w-full">
            <Polaroid src="/work/aurora-hair-salon.png" caption="fresh off the desk" className="w-full" />
          </span>
        </DropIn>
        <DropIn className="absolute right-[3%] top-[20%] w-56 xl:right-[5%] xl:w-64" rotate={8} draggable>
          <span className="pointer-events-auto block w-full">
            <Polaroid src="/work/kikumori-realty.png" caption="recent work ✿" className="w-full" />
          </span>
        </DropIn>
      </div>

      <div className="relative z-10 mx-auto mt-10 max-w-5xl sm:mt-16">
        <div className="flex flex-col items-center text-center">
          <div className="doodle-box relative inline-block border-2 border-ink px-5 py-2">
            <span className="text-3xl font-medium sm:text-4xl">what&apos;s up</span>
          </div>

          <FadeUp className="mt-10">
            <ScrollWords
              words={words}
              className="mx-auto max-w-3xl font-hand text-3xl font-medium leading-[1.2] sm:text-4xl lg:text-5xl"
            />
          </FadeUp>

          {/* mobile polaroids */}
          <div className="mt-10 flex justify-center gap-6 lg:hidden">
            <Polaroid src="/work/aurora-hair-salon.png" caption="fresh off the desk" className="w-40 -rotate-3" />
            <Polaroid src="/work/kikumori-realty.png" caption="recent work ✿" className="w-40 rotate-3" />
          </div>

          <div className="mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3 sm:mt-14">
            {skills.map((s, i) => (
              <ScaleIn key={s.label} delay={0.1 + i * 0.08} className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: s.color }}
                  className={`inline-flex h-14 items-center px-6 text-2xl font-semibold tracking-tight sm:h-[4.5rem] sm:px-8 sm:text-3xl ${
                    i % 2 ? "rough-c" : "rough-a"
                  } ${s.light ? "text-white" : "text-ink"}`}
                >
                  {s.label}
                </span>
                <span
                  style={{ backgroundColor: s.color }}
                  className={`relative inline-block size-14 shrink-0 sm:size-[4.5rem] ${i % 2 ? "rough-a" : "rough-b"}`}
                >
                  <span className="emoji-a absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">
                    {s.emojis[0]}
                  </span>
                  <span className="emoji-b absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">
                    {s.emojis[1]}
                  </span>
                </span>
              </ScaleIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const n = projects.length;
  return (
    <section id="work" className="paper-grid scroll-mt-24 pb-24 pt-10 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:pb-24">
        <HandHeading>explore my work!</HandHeading>
        <span className="mt-6 block text-center">
          <Letters
            text="FEATURED WORKS"
            className="display max-w-[9ch] text-center text-6xl leading-[0.92] tracking-tight sm:text-8xl lg:text-9xl"
          />
        </span>
        <DropIn className="mt-8 max-w-md" rotate={-3}>
          <span className="note-fold inline-block bg-yellow-soft px-6 py-2.5 text-base font-medium leading-snug text-ink shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            A few brands I helped make bolder, brighter, and easier to love.
          </span>
        </DropIn>
      </div>

      {/* stacked sticky cards */}
      <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
        {projects.map((p, i) => {
          const t = cardThemes[i % cardThemes.length];
          const fg = t.light ? "text-white" : "text-ink";
          const chip = t.light ? "#ffffff" : "var(--color-ink)";
          const step = Math.round((i * 84) / Math.max(n - 1, 1));
          return (
            <article key={p.slug} className="lg:sticky lg:top-28">
              <div className="flex" style={{ marginLeft: i === 0 ? 0 : `min(calc(${step}% - 72px), calc(100% - 340px))` }}>
                <span
                  style={{ backgroundColor: t.bg }}
                  className={`inline-flex items-center gap-2 py-3.5 pr-14 font-mono text-xs font-bold uppercase tracking-[0.2em] sm:gap-3.5 sm:py-6 sm:pr-28 sm:text-base ${fg} ${
                    i === 0
                      ? "pl-5 [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:pl-9 sm:[clip-path:polygon(0_0,calc(100%-76px)_0,100%_100%,0_100%)]"
                      : "pl-16 [clip-path:polygon(44px_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:pl-[6.75rem] sm:[clip-path:polygon(76px_0,calc(100%-76px)_0,100%_100%,0_100%)]"
                  }`}
                >
                  <FolderIcon />
                  Project {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div
                style={{ backgroundColor: t.bg }}
                className="grid grid-cols-1 gap-6 p-6 sm:p-10 lg:min-h-[calc(100vh-14rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-14"
              >
                <div className={`flex flex-col ${fg}`}>
                  <span className="inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-[0.2em]">
                    <span className="size-3 rounded-full" style={{ backgroundColor: chip }} />
                    {p.client}
                  </span>
                  <h2 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl">{p.title}</h2>
                  <p className={`mt-5 max-w-lg text-lg leading-relaxed ${t.light ? "text-white/90" : "text-ink/85"}`}>
                    {p.summary}
                  </p>
                  <Link
                    href={`/work/${p.slug}`}
                    style={{ borderColor: chip }}
                    className="group mt-8 inline-flex items-center gap-2.5 self-start border-b-2 pb-1 font-mono text-sm font-bold uppercase tracking-[0.2em]"
                  >
                    View project
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-12">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{ backgroundColor: chip }}
                        className={`px-4 pb-2 pt-2.5 font-mono text-base font-bold uppercase tracking-wide [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)] ${
                          t.light ? "text-ink" : "text-white"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:self-center">
                  <Link href={`/work/${p.slug}`} className="relative block" aria-label={`View ${p.title}`}>
                    <span className="absolute -left-5 -top-3 z-10 h-6 w-24 -rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
                    <span className="absolute -right-5 -top-3 z-10 h-6 w-24 rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
                    <div
                      style={{ borderColor: chip }}
                      className="relative aspect-[4/5] w-full overflow-hidden border-4 bg-surface lg:aspect-auto lg:h-[calc(100vh-21rem)]"
                    >
                      <Image
                        src={p.image}
                        alt={`${p.title} — ${p.type} for ${p.client}`}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-contain p-2 transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex flex-col items-center gap-3 text-center">
        <p className="font-hand text-2xl sm:text-3xl">psst… there&apos;s a lot more!</p>
        <ScaleIn from={0.7}>
          <Link
            href="/work"
            className="group/cta inline-flex items-center gap-3 border-2 border-ink bg-ink py-2.5 pl-2.5 pr-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-transparent hover:text-ink"
          >
            <span className="flex size-9 items-center justify-center bg-yellow text-ink transition-colors duration-200 group-hover/cta:bg-magenta">
              <ArrowUpRight />
            </span>
            See all {gallery.length} designs
          </Link>
        </ScaleIn>
      </div>
    </section>
  );
}

const tapeColors = [
  "var(--color-yellow-soft)",
  "var(--color-mint)",
  "var(--color-cyan)",
  "var(--color-pink-soft)",
];
const tilts = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "-rotate-2", "rotate-1"];

function TrustedBy() {
  return (
    <section className="paper-grid scroll-mt-24 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <p className="text-center font-hand text-3xl sm:text-4xl">trusted by</p>
        </FadeUp>
        <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10">
          {clients.map((c, i) => (
            <ScaleIn key={c} delay={0.1 + i * 0.06}>
              <div className={`relative flex h-16 min-w-56 items-center justify-center px-8 ${tilts[i % tilts.length]}`}>
                <span
                  className="tape-strip tape-shape absolute inset-0"
                  style={{ backgroundColor: tapeColors[i % tapeColors.length] }}
                />
                <span className="display relative z-10 whitespace-nowrap text-2xl uppercase leading-none tracking-wide">
                  {c}
                </span>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="paper-grid relative scroll-mt-24">
      <LensArea className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 pb-4 pt-16 text-center sm:gap-6 sm:pt-20">
        <ScaleIn from={0.85}>
          <Smiley className="size-20 sm:size-24" />
        </ScaleIn>
        <Letters text="Let's talk" className="display text-7xl uppercase leading-[0.9] tracking-tight sm:text-9xl" />
        <FadeUp>
          <p className="mx-auto max-w-xl font-hand text-2xl leading-snug text-ink/80 sm:text-3xl">{studio.contactBlurb}</p>
        </FadeUp>
      </LensArea>

      <div className="px-4 pb-20 pt-10 sm:px-8 lg:px-20">
        <div className="relative mx-auto max-w-4xl">
          <FadeUp className="relative z-20 mb-6 flex justify-center lg:absolute lg:-left-24 lg:-top-14 lg:mb-0 lg:block lg:w-80">
            <div className="relative w-full max-w-sm -rotate-2 bg-cyan p-5 pt-6 shadow-[2px_6px_18px_rgba(17,18,18,0.22)]">
              <span className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-yellow-soft/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
              <span className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-pink-soft/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
              <div className="flex items-start gap-3 text-left">
                <span className="display grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-orange text-2xl leading-none">
                  H
                </span>
                <div>
                  <p className="font-semibold">{studio.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/75">{studio.contactNote}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-blue px-2.5 py-1 text-xs font-bold">
                    ♥ Replies within a day
                  </span>
                </div>
              </div>
            </div>
          </FadeUp>

          <a href={`mailto:${studio.email}`} className="group relative block">
            <span className="absolute -left-5 -top-3 z-10 h-6 w-28 -rotate-[8deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
            <span className="absolute -right-5 -top-3 z-10 h-6 w-28 rotate-[8deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
            <div className="doodle-box relative flex flex-col items-center gap-2 border-[3px] border-ink bg-yellow px-6 py-16 text-center shadow-[8px_12px_0_var(--color-ink)] transition-transform duration-300 group-hover:-rotate-1 sm:gap-3 sm:py-24">
              <p className="font-hand text-3xl sm:text-4xl">let&apos;s make something together</p>
              <span className="display text-7xl uppercase leading-none tracking-tight sm:text-[9rem]">Contact</span>
              <span className="mt-3 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-mono text-sm font-bold uppercase tracking-[0.2em] transition-transform duration-200 group-hover:translate-x-1">
                drop a line
                <ArrowIcon />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Splash />
      <Hero />
      <About />
      <Experience />
      <Work />
      <TrustedBy />
      <Contact />
    </>
  );
}
