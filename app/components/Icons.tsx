type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const HomeIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></svg>
);
export const UserIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
);
export const GridIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
);
export const BrushIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><path d="M14 4l6 6-8 8-6-6z" /><path d="M6 12c-2 0-3 2-3 4s-1 4-1 4 4 0 6-1 2-3 2-3" /></svg>
);
export const MailIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></svg>
);
export const ArrowIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
);
export const MenuIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const CloseIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const FolderIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M3 6h6l2 2h10v11H3z" /></svg>
);
export const InstagramIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>
);
export const BehanceIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><path d="M3 6h5a3 3 0 0 1 0 6H3zM3 12h6a3 3 0 0 1 0 6H3z" /><path d="M15 7h5M14 14h7a3.5 3.5 0 1 0-1 2.5" /></svg>
);
export const DribbbleIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="9" /><path d="M5 6c4 3 10 4 15 3M3.5 13c5-2 11-1 15 6M9 3.5c3 4 5 10 5 17" /></svg>
);

export const SocialIcon = ({ name, className }: { name: string; className?: string }) =>
  name === "Instagram" ? (
    <InstagramIcon className={className} />
  ) : name === "Behance" ? (
    <BehanceIcon className={className} />
  ) : (
    <DribbbleIcon className={className} />
  );

/** Spinning hand-drawn star */
export const Star = ({ className = "" }: P) => (
  <svg viewBox="0 0 40 40" aria-hidden className={`spin-slow inline-block h-[0.85em] w-[0.85em] align-[-0.08em] ${className}`}>
    <path d="M20 2 24 15 38 15 27 24 31 38 20 29 9 38 13 24 2 15 16 15Z" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

/** Smiley that wobbles and blinks */
export const Smiley = ({ className = "" }: P) => (
  <svg viewBox="0 0 100 100" aria-hidden className={`wobble ${className}`}>
    <circle cx="50" cy="50" r="44" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="5" />
    <g className="blink" style={{ transformOrigin: "50% 40%" }}>
      <ellipse cx="36" cy="40" rx="5" ry="8" fill="var(--color-ink)" />
      <ellipse cx="64" cy="40" rx="5" ry="8" fill="var(--color-ink)" />
    </g>
    <path d="M30 60 Q50 80 70 60" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/** Hand-drawn arrow curling down */
export const CurlyArrow = ({ className = "" }: P) => (
  <svg viewBox="0 0 60 60" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M10 6c18 2 30 12 22 22-6 7-14-2-6-8 8-5 14 6 14 26" />
    <path d="m32 46 8 8 7-10" />
  </svg>
);

/** Wavy divider line */
export const Squiggle = ({ className = "" }: P) => (
  <svg viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M0 12 Q 25 0 50 12 T 100 12 T 150 12 T 200 12 T 250 12 T 300 12 T 350 12 T 400 12 T 450 12 T 500 12 T 550 12 T 600 12 T 650 12 T 700 12 T 750 12 T 800 12 T 850 12 T 900 12 T 950 12 T 1000 12 T 1050 12 T 1100 12 T 1150 12 T 1200 12" />
  </svg>
);

export const BriefcaseIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}><rect x="3" y="7" width="18" height="13" rx="1" /><path d="M9 7V4h6v3M3 13h18" /></svg>
);
