"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/cv";
import { publicPath } from "@/lib/paths";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] shadow-[0_1px_0_var(--line)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <a
          href="#top"
          className="display text-sm font-semibold tracking-[0.08em] text-ink uppercase"
        >
          {profile.shortName}
          <span className="text-forest">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[0.8rem] font-medium tracking-[0.12em] text-ink-muted uppercase transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-forest transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href={publicPath("/Arjun_Chaudhary_CV.pdf")}
            download
            className="text-[0.8rem] font-semibold tracking-[0.12em] text-forest uppercase transition-colors hover:text-forest-deep"
          >
            CV
          </a>
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px w-full bg-ink transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-ink transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`fixed inset-0 top-16 bg-[color-mix(in_srgb,var(--bg)_96%,transparent)] backdrop-blur-md transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-6 px-8 py-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="display text-3xl font-semibold tracking-tight text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={publicPath("/Arjun_Chaudhary_CV.pdf")}
            download
            onClick={() => setOpen(false)}
            className="display text-3xl font-semibold tracking-tight text-forest"
          >
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
