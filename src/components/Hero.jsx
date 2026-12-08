import { personal } from "../data/portfolio";
import { ArrowDownIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16 pb-24 md:pt-28 md:pb-36">
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-130 max-w-4xl rounded-full bg-linear-to-br from-sky-100 via-indigo-50 to-transparent opacity-80 blur-3xl"
      />

      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col-reverse gap-12 md:flex-row md:items-center md:gap-16">
          <div className="flex-1">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-3 py-1 text-xs font-medium text-ink-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                </span>
                {personal.status}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-5xl leading-[1.04] font-semibold tracking-tighter sm:text-6xl md:text-7xl">
                {personal.name}
              </h1>
              <p className="mt-3 text-lg font-medium tracking-tight text-accent md:text-xl">
                {personal.role}
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-xl leading-snug tracking-tight text-muted md:text-2xl">
                {personal.headline}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  View my work
                  <ArrowDownIcon />
                </a>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-line bg-white px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:border-ink-2"
                >
                  Download CV
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <PinIcon />
                  {personal.location}
                </span>
                <span className="flex items-center gap-4">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="transition-colors hover:text-ink"
                  >
                    <GitHubIcon />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-ink"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={`mailto:${personal.email}`}
                    aria-label="Email"
                    className="transition-colors hover:text-ink"
                  >
                    <MailIcon />
                  </a>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="shrink-0">
            <div className="relative size-40 sm:size-48 md:size-72">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-full bg-linear-to-br from-sky-200/70 to-indigo-200/60 blur-2xl"
              />
              <img
                src={personal.avatar}
                alt={`Portrait of ${personal.name}`}
                className="relative size-full rounded-full object-cover shadow-xl ring-1 shadow-black/10 ring-black/5"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
