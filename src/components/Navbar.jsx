import { useEffect, useState } from "react";
import { personal } from "../data/portfolio";
import { MenuIcon } from "./Icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
        scrolled || open ? "border-hairline bg-white/80" : "border-transparent bg-white/60"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="text-[15px] font-semibold tracking-tight">
          {personal.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-ink-2 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-ink-2"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 text-ink-2 hover:bg-surface md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-hairline px-6 pt-2 pb-6 md:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-hairline py-3.5 text-lg font-medium tracking-tight"
            >
              {l.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white"
          >
            View resume
          </a>
        </nav>
      )}
    </header>
  );
}
