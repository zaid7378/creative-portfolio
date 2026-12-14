"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Base = { children?: React.ReactNode; className?: string; style?: React.CSSProperties };

/** Sticker that drops in from above with a springy wobble. Optionally draggable. */
export function DropIn({
  children,
  className,
  style,
  rotate = -4,
  y = -28,
  delay = 0,
  damping = 13,
  draggable = false,
}: Base & { rotate?: number; y?: number; delay?: number; damping?: number; draggable?: boolean }) {
  const reduce = useReducedMotion();
  const inner = draggable ? (
    <motion.div
      drag
      dragMomentum
      dragTransition={{ power: 0.25, timeConstant: 220 }}
      whileDrag={{ scale: 1.06, zIndex: 40 }}
      className="cursor-grab touch-none active:cursor-grabbing"
    >
      {children}
    </motion.div>
  ) : (
    children
  );
  if (reduce) return <div className={className} style={{ ...style, rotate: `${rotate}deg` }}>{inner}</div>;
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, rotate: rotate * 1.8 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 210, damping, delay }}
    >
      {inner}
    </motion.div>
  );
}

/** Pops in from a smaller scale. */
export function ScaleIn({
  children,
  className,
  style,
  from = 0.8,
  delay = 0.2,
}: Base & { from?: number; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: from }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Fades and rises into place. */
export function FadeUp({
  children,
  className,
  style,
  y = 28,
  delay = 0,
}: Base & { y?: number; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Splits text into letters that rise in one after another. */
export function Letters({
  text,
  className,
  stagger = 0.04,
  delay = 0,
  y = "0.5em",
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  y?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi}>
          <span aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, ci) => (
              <motion.span
                key={ci}
                className="inline-block"
                variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}

/** Words that rise in sequence (used for the hero statement). */
export function Words({
  children,
  className,
  delay = 0,
  stagger = 0.06,
}: {
  children: React.ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {children.map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{ hidden: { opacity: 0, y: "0.4em" }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {c}
          {i < children.length - 1 ? " " : null}
        </motion.span>
      ))}
    </motion.span>
  );
}

function ScrollWord({
  word,
  i,
  n,
  progress,
}: {
  word: React.ReactNode;
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const start = (i / Math.max(n, 1)) * 0.7;
  const opacity = useTransform(progress, [start, start + 0.28], [0.15, 1]);
  const filter = useTransform(opacity, (o) => `blur(${((1 - o) * 6).toFixed(2)}px)`);
  return (
    <motion.span style={{ opacity, filter }} className="inline-block">
      {word}
      {" "}
    </motion.span>
  );
}

/** Paragraph whose words fade and un-blur as it scrolls into view. */
export function ScrollWords({ words, className }: { words: React.ReactNode[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 15%"] });
  if (reduce)
    return (
      <p ref={ref} className={className}>
        {words.map((w, i) => (
          <span key={i}>{w} </span>
        ))}
      </p>
    );
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

/** Area with a colour-inverting square "lens" that follows the cursor (desktop only). */
export function LensArea({
  children,
  className,
  clamp = [20, 80],
}: Base & { clamp?: [number, number] }) {
  const lens = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = lens.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      let x = ((clientX - box.left) / box.width) * 100;
      let y = ((clientY - box.top) / box.height) * 100;
      x = Math.min(clamp[1], Math.max(clamp[0], x));
      y = Math.min(clamp[1], Math.max(clamp[0], y));
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
    });
  }

  return (
    <div className={`group/lens relative ${className ?? ""}`} onPointerMove={onMove}>
      {children}
      <span
        ref={lens}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 scale-[0.35] opacity-0 transition-[opacity,scale] duration-300 ease-out [backdrop-filter:invert(1)] group-hover/lens:scale-100 group-hover/lens:opacity-100 lg:block"
      >
        <span className="absolute -left-2 -top-2 size-4 bg-ink" />
        <span className="absolute -right-2 -top-2 size-4 bg-ink" />
        <span className="absolute -bottom-2 -left-2 size-4 bg-ink" />
        <span className="absolute -bottom-2 -right-2 size-4 bg-ink" />
      </span>
    </div>
  );
}

/** Gentle endless bobbing. */
export function Float({
  children,
  className,
  amplitude = 6,
  duration = 4,
  delay = 0,
}: Base & { amplitude?: number; duration?: number; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ repeat: Infinity, duration, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** Can be dragged around and springs back to where it started. */
export function SnapDrag({ children, className }: Base) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.6}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 12 }}
      whileDrag={{ scale: 1.04, rotate: -4 }}
      className={`cursor-grab touch-none active:cursor-grabbing ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/** Number that counts up from 0 when scrolled into view. */
export function CountUp({ to, duration = 1.4, className }: { to: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = String(to);
      return;
    }
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);
  return (
    <span ref={ref} className={className}>
      0
    </span>
  );
}
