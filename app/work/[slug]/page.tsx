import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, CurlyArrow } from "../../components/Icons";
import { DropIn, FadeUp, Letters, ScaleIn } from "../../components/motion";
import { projects, studio } from "../../data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? { title: `${project.title} — ${studio.name}`, description: project.summary }
    : { title: studio.name };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const story = [
    { label: "the brief", text: project.brief, color: "var(--color-pink-soft)", rotate: -2 },
    { label: "the design", text: project.design, color: "var(--color-cyan)", rotate: 1.5 },
    { label: "the details", text: project.details, color: "var(--color-mint)", rotate: -1 },
  ];

  return (
    <article className="paper-grid px-4 pb-24 pt-10 sm:px-8 lg:px-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-mono text-sm font-bold uppercase tracking-[0.2em] hover:text-blue"
      >
        <ArrowIcon className="size-4 rotate-180" /> All work
      </Link>

      <header className="mx-auto mt-10 flex max-w-4xl flex-col items-center text-center">
        <p className="font-hand text-2xl sm:text-3xl">
          project {String(index + 1).padStart(2, "0")} · {project.type.toLowerCase()}
        </p>
        <CurlyArrow className="mt-1 size-9" />
        <ScaleIn from={0.6} delay={0.1} className="mt-4">
          <div className="doodle-box inline-block border-[3px] border-orange px-6 py-1 sm:px-10">
            <Letters
              text={project.title.toUpperCase()}
              className="display text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl"
              stagger={0.05}
              delay={0.3}
              y="0.7em"
            />
          </div>
        </ScaleIn>
        <DropIn className="mt-8 max-w-md" rotate={-3} delay={0.6}>
          <span className="note-fold inline-block bg-yellow-soft px-6 py-2.5 text-base font-medium leading-snug shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            {project.summary}
          </span>
        </DropIn>
      </header>

      <div className="mx-auto mt-16 grid max-w-6xl items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* the poster */}
        <FadeUp className="relative">
          <span className="absolute -left-5 -top-3 z-10 h-6 w-28 -rotate-[9deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
          <span className="absolute -right-5 -top-3 z-10 h-6 w-28 rotate-[9deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
          <div className="border-4 border-ink bg-white shadow-[8px_12px_0_var(--color-ink)]">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.type} for ${project.client}`}
              width={1080}
              height={1350}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="h-auto w-full"
            />
          </div>
        </FadeUp>

        {/* the story */}
        <div className="flex flex-col gap-10">
          <FadeUp>
            <dl className="grid gap-6 border-2 border-ink bg-surface p-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Client</dt>
                <dd className="mt-1 text-xl font-semibold">{project.client}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Type</dt>
                <dd className="mt-1 text-xl font-semibold">{project.type}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Tags</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-ink px-3 pb-1 pt-1.5 font-mono text-sm font-bold uppercase tracking-wide text-white [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)]"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </FadeUp>

          {story.map((s, i) => (
            <DropIn key={s.label} rotate={s.rotate} delay={i * 0.12}>
              <section
                className="note-fold relative p-6 pt-8 shadow-[2px_6px_18px_rgba(17,18,18,0.22)]"
                style={{ backgroundColor: s.color }}
              >
                <span className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
                <h2 className="font-hand text-3xl">{s.label}</h2>
                <p className="mt-3 leading-relaxed">{s.text}</p>
              </section>
            </DropIn>
          ))}
        </div>
      </div>

      <section className="mx-auto mt-24 max-w-6xl">
        <p className="font-hand text-3xl">what I delivered</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.deliverables.map((d, i) => (
            <ScaleIn key={d} delay={i * 0.06}>
              <li className="flex items-center gap-4 border-2 border-ink bg-surface p-4 text-lg font-semibold">
                <span className="display grid size-10 shrink-0 place-items-center bg-yellow text-2xl leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {d}
              </li>
            </ScaleIn>
          ))}
        </ul>
      </section>

      <Link href={`/work/${next.slug}`} className="group relative mx-auto mt-24 block max-w-4xl">
        <div className="doodle-box flex flex-col items-center gap-2 border-[3px] border-ink bg-yellow px-6 py-14 text-center shadow-[8px_12px_0_var(--color-ink)] transition-transform duration-300 group-hover:-rotate-1">
          <p className="font-hand text-3xl">next project</p>
          <span className="display text-6xl uppercase leading-none tracking-tight sm:text-8xl">{next.title}</span>
          <span className="mt-3 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-mono text-sm font-bold uppercase tracking-[0.2em] transition-transform group-hover:translate-x-1">
            take a look <ArrowIcon />
          </span>
        </div>
      </Link>
    </article>
  );
}
