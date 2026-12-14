"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { studio } from "../data";
import {
  ArrowUpRight,
  BriefcaseIcon,
  CloseIcon,
  GridIcon,
  HomeIcon,
  MenuIcon,
  SocialIcon,
  UserIcon,
} from "./Icons";

const links = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/#about", label: "About", Icon: UserIcon },
  { href: "/#experience", label: "Experience", Icon: BriefcaseIcon },
  { href: "/work", label: "Work", Icon: GridIcon },
];

const socialColors = ["var(--color-yellow)", "var(--color-magenta)", "var(--color-green)"];

export function SocialButtons({ size = "size-10" }: { size?: string }) {
  return studio.socials.map((s, i) => (
    <a
      key={s.label}
      href={s.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={s.label}
      style={{ backgroundColor: socialColors[i % socialColors.length] }}
      className={`flex ${size} items-center justify-center rounded-full border-2 border-white text-ink shadow-[1.5px_1.5px_0_rgba(25,21,16,0.25)] transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <SocialIcon name={s.label} className="size-[18px]" />
    </a>
  ));
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm">
      <div className="relative flex items-stretch justify-between border-b border-ink/10 pl-4 pr-3 sm:pl-5">
        <div className="flex items-stretch gap-2">
          <Link href="/" aria-label={`${studio.name} home`} className="flex items-center pr-2">
            <span className="display grid size-10 place-items-center rounded-full border-2 border-ink bg-orange text-2xl leading-none text-ink">
              H
            </span>
          </Link>
          <nav className="hidden items-stretch md:flex">
            {links.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center justify-center gap-2.5 px-5 py-4 font-mono text-sm font-bold uppercase leading-none tracking-widest text-ink transition-colors ${
                  href === pathname ? "bg-yellow" : "hover:bg-chrome"
                }`}
              >
                <Icon />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 py-2">
          <SocialButtons />
          <Link
            href="/#contact"
            className="hidden items-center gap-2.5 border-2 border-ink px-5 py-2 font-mono text-sm font-bold uppercase tracking-widest text-ink transition-colors hover:bg-ink hover:text-white sm:inline-flex"
          >
            <ArrowUpRight />
            Contact
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 items-center justify-center border-2 border-ink bg-surface md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-b-2 border-ink bg-surface md:hidden">
          {[...links, { href: "/#contact", label: "Contact", Icon: ArrowUpRight }].map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 border-t border-ink/10 px-5 py-4 font-mono text-sm font-bold uppercase tracking-widest hover:bg-yellow"
            >
              <Icon />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
