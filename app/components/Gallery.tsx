"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { GalleryItem } from "../data";
import { ArrowIcon, CloseIcon } from "./Icons";

const EASE = [0.22, 1, 0.36, 1] as const;
const chipColors = [
  "var(--color-yellow)",
  "var(--color-mint)",
  "var(--color-cyan)",
  "var(--color-pink-soft)",
  "var(--color-yellow-soft)",
];
const tilts = [-1.5, 1, -0.5, 1.5, -1, 0.5];
const tapeColors = ["bg-cyan/70", "bg-yellow-soft/70", "bg-pink-soft/70", "bg-mint/70"];

/** Mix clients together so "All" doesn't show one brand in a long block. */
function interleave(items: GalleryItem[]) {
  const groups = new Map<string, GalleryItem[]>();
  for (const it of items) groups.set(it.client, [...(groups.get(it.client) ?? []), it]);
  const lists = [...groups.values()];
  const out: GalleryItem[] = [];
  for (let i = 0; out.length < items.length; i++)
    for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);

  const clients = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) counts.set(it.client, (counts.get(it.client) ?? 0) + 1);
    return [...counts.entries()];
  }, [items]);

  const shown = useMemo(
    () => (filter === "All" ? interleave(items) : items.filter((i) => i.client === filter)),
    [filter, items],
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)),
    [shown.length],
  );

  // keyboard + scroll lock while the viewer is open
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : shown[open];

  return (
    <>
      {/* filter chips */}
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3" role="group" aria-label="Filter by client">
        {[["All", items.length] as const, ...clients].map(([name, count], i) => {
          const active = filter === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(name)}
              style={{ backgroundColor: active ? "var(--color-ink)" : chipColors[i % chipColors.length] }}
              className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm ${
                i % 2 ? "rough-c" : "rough-a"
              } ${active ? "-rotate-2 scale-105 text-white" : "text-ink"}`}
            >
              {name}
              <span className={`rounded-full px-1.5 text-[10px] ${active ? "bg-yellow text-ink" : "bg-white/70"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* masonry grid */}
      <div key={filter} className="mx-auto mt-14 max-w-7xl columns-1 gap-8 sm:columns-2 lg:columns-3">
        {shown.map((it, i) => (
          <motion.figure
            key={it.src}
            initial={reduce ? false : { opacity: 0, y: 40, rotate: tilts[i % tilts.length] * 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.02, transition: { duration: 0.25 } }}
            className="group relative mb-10 break-inside-avoid"
          >
            <span
              aria-hidden
              className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 ${
                i % 2 ? "rotate-3" : "-rotate-2"
              } ${tapeColors[i % tapeColors.length]} shadow-[0_1px_3px_rgba(17,18,18,0.15)]`}
            />
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="block w-full cursor-zoom-in bg-white p-2.5 pb-3 text-left shadow-[0_6px_18px_rgba(17,18,18,0.18)] transition-shadow duration-300 group-hover:shadow-[8px_12px_0_var(--color-ink)]"
              aria-label={`Open ${it.title} for ${it.client}`}
            >
              <span className="relative block overflow-hidden">
                <Image
                  src={it.src}
                  alt={`${it.title} — ${it.kind.toLowerCase()} design for ${it.client}`}
                  width={it.w}
                  height={it.h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25">
                  <span className="scale-75 rounded-full border-[3px] border-white bg-yellow px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink opacity-0 shadow-[0_4px_10px_rgba(25,21,16,0.25)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    take a look ✦
                  </span>
                </span>
              </span>
              <span className="mt-2.5 flex items-start justify-between gap-3 px-1">
                <span className="font-hand text-xl leading-tight">{it.title}</span>
                <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest text-ink/50">
                  {it.client}
                </span>
              </span>
            </button>
          </motion.figure>
        ))}
      </div>

      {/* full-screen viewer */}
      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            key="viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} — ${current.client}`}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border-[3px] border-white bg-magenta text-white transition-transform hover:rotate-90"
            >
              <CloseIcon />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                className="relative flex max-h-[78vh] max-w-full items-center justify-center"
                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                drag={reduce ? false : "x"}
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) step(1);
                  if (info.offset.x > 80) step(-1);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={current.src}
                  alt={`${current.title} — ${current.kind.toLowerCase()} design for ${current.client}`}
                  width={current.w}
                  height={current.h}
                  sizes="90vw"
                  priority
                  draggable={false}
                  className="h-auto max-h-[78vh] w-auto max-w-full border-[6px] border-white shadow-[8px_12px_0_var(--color-yellow)]"
                />
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-4 text-white" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous design"
                className="grid size-11 place-items-center border-2 border-white bg-blue transition-colors hover:bg-magenta"
              >
                <ArrowIcon className="size-5 rotate-180" />
              </button>
              <div className="min-w-0 text-center">
                <p className="truncate font-hand text-2xl leading-tight sm:text-3xl">{current.title}</p>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-white/60">
                  {current.client} · {String(open + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next design"
                className="grid size-11 place-items-center border-2 border-white bg-blue transition-colors hover:bg-magenta"
              >
                <ArrowIcon className="size-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
