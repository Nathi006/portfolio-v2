import { personal } from "../data/portfolio";

export default function Footer() {
  const links = [
    { label: "GitHub", href: personal.github, external: true },
    { label: "LinkedIn", href: personal.linkedin, external: true },
    { label: "Email", href: `mailto:${personal.email}` },
    { label: "Resume", href: personal.resumeUrl, external: true },
  ];

  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {personal.name}. {personal.location}.
        </p>
        <nav className="flex gap-6" aria-label="Footer">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
