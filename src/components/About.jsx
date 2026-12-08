import { personal, education } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Software that solves real problems." className="bg-surface">
      <div className="grid gap-10 md:grid-cols-5 md:gap-14">
        <Reveal className="md:col-span-3">
          <div className="space-y-5 text-lg leading-relaxed text-ink-2 md:text-xl">
            {personal.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="md:col-span-2">
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Education</p>
            <h3 className="mt-3 text-lg leading-snug font-semibold tracking-tight">
              {education.degree}
            </h3>
            <p className="mt-1 text-[15px] text-ink-2">{education.school}</p>
            <p className="mt-1 text-sm text-muted">{education.period}</p>

            <p className="mt-6 text-xs font-semibold tracking-wide text-muted uppercase">
              Relevant coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <li key={c} className="rounded-full bg-surface px-3 py-1 text-[13px] text-ink-2">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
