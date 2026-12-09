import { useState } from "react";
import { projects, otherProjects } from "../data/portfolio";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

function LinkButton({ href, primary, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        primary
          ? "bg-accent text-white hover:bg-accent-hover"
          : "border border-line bg-white text-ink hover:border-ink-2"
      }`}
    >
      {children}
    </a>
  );
}

// Screenshots of the live app in a minimal browser frame. Clicking the frame opens
// the site; when there are several screens, a segmented control switches between them.
function BrowserPreview({ project }) {
  const [active, setActive] = useState(0);
  const shots = project.previews;
  const host = new URL(project.live).host;

  return (
    <div className="mb-8 md:mb-10">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the live ${project.title} site`}
        className="group block overflow-hidden rounded-2xl bg-white shadow-lg ring-1 shadow-black/5 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="flex items-center gap-3 border-b border-hairline bg-white px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto max-w-full truncate rounded-md bg-surface px-3 py-0.5 text-xs text-muted sm:min-w-60 sm:text-center">
            {host}
          </span>
          <span className="hidden w-[42px] sm:block" aria-hidden />
        </div>
        <div className="relative aspect-[2/1] overflow-hidden bg-white">
          {shots.map((shot, i) => (
            <img
              key={shot.label}
              src={shot.src}
              alt={`${project.title}: ${shot.label}`}
              aria-hidden={i !== active}
              loading="lazy"
              className={`absolute inset-0 size-full object-cover object-top-left transition duration-700 group-hover:scale-[1.02] ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <span className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-black/40 via-transparent to-transparent pb-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-ink shadow backdrop-blur">
              Visit live site <ArrowUpRightIcon />
            </span>
          </span>
        </div>
      </a>

      {shots.length > 1 && (
        <div className="mt-4 flex justify-center">
          <div
            className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5"
            role="group"
            aria-label={`${project.title} screens`}
          >
            {shots.map((shot, i) => (
              <button
                key={shot.label}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-[13px] ${
                  i === active ? "bg-ink text-white" : "text-ink-2 hover:text-ink"
                }`}
              >
                {shot.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FeaturedProject({ project, index }) {
  return (
    <Reveal delay={index * 80}>
      <article className="rounded-3xl bg-surface p-5 sm:p-7 md:p-10">
        {project.previews?.length > 0 && project.live && <BrowserPreview project={project} />}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-accent">{project.subtitle}</span>
          <span className="text-line" aria-hidden>
            •
          </span>
          <span className="text-muted">{project.context}</span>
        </div>

        <h3 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{project.title}</h3>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">{project.summary}</p>

        <dl className="mt-8 grid gap-6 border-t border-hairline pt-8 md:grid-cols-2 md:gap-10">
          {project.details.map((d) => (
            <div key={d.label}>
              <dt className="text-sm font-semibold">{d.label}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{d.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li
                key={t}
                className="rounded-full bg-white px-3 py-1 text-[13px] font-medium text-ink-2 ring-1 ring-black/5"
              >
                {t}
              </li>
            ))}
          </ul>

          {(project.live || project.github) && (
            <div className="flex shrink-0 gap-2">
              {project.live && (
                <LinkButton href={project.live} primary>
                  Live site <ArrowUpRightIcon />
                </LinkButton>
              )}
              {project.github && (
                <LinkButton href={project.github}>
                  <GitHubIcon className="size-4" /> Code
                </LinkButton>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Software I've built."
      intro="Full-stack applications built in agile teams, from database schema to deployed front end."
    >
      <div className="space-y-6">
        {projects.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="text-xl font-semibold tracking-tight">More projects</h3>
      </Reveal>
      <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
        {otherProjects.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 60}>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 py-6 md:flex-row md:items-start md:gap-10"
            >
              <span className="text-sm text-muted md:w-16 md:pt-0.5">{p.year}</span>
              <span className="flex-1">
                <span className="flex items-center gap-1.5 text-lg font-semibold tracking-tight group-hover:text-accent">
                  {p.title}
                  <ArrowUpRightIcon className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="mt-1 block max-w-2xl text-[15px] leading-relaxed text-muted">
                  {p.description}
                </span>
              </span>
              <span className="flex flex-wrap gap-2 md:max-w-56 md:justify-end">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-surface px-3 py-1 text-xs text-ink-2">
                    {t}
                  </span>
                ))}
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
