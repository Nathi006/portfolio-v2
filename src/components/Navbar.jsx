import { useState } from "react";
import { personal } from "../data/portfolio";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#5500ff] border-b-[2.5px] border-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono font-bold text-lg tracking-tight hover:underline"
        >
          {personal.name.split(" ")[0]}
          <span className="text-[#d7d1d4]">.</span>
          {personal.name.split(" ")[1] ?? ""}
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-sm font-bold px-3 py-1 hover:bg-[#0A0A0A] hover:text-[#FFE500] transition-colors rounded-none"
            >
              {l.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn bg-[#0A0A0A] text-[#bdbdbd] px-4 py-1.5 text-sm ml-4"
          >
            Resume ↗
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden font-mono font-bold text-xl border-2 border-[#0A0A0A] px-2 py-0.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="md:hidden border-t-[2.5px] border-[#0A0A0A] bg-[#FFE500]">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-mono font-bold text-sm px-6 py-3 border-b-[2px] border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFE500]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            className="block font-mono font-bold text-sm px-6 py-3 hover:bg-[#0A0A0A] hover:text-[#FFE500]"
          >
            Resume ↗
          </a>
        </nav>
      )}
    </header>
  );
}
