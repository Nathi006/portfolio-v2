import { experience, leadership } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

function Timeline({ heading, items }) {
  return (
    <div>
      <Reveal>
        <h3 className="text-xs font-semibold tracking-wide text-muted uppercase">{heading}</h3>
      </Reveal>
      <ol className="mt-4 border-t border-hairline">
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={`${item.org}-${item.period}`}
            delay={i * 60}
            className="grid gap-2 border-b border-hairline py-7 md:grid-cols-[13rem_1fr] md:gap-10"
          >
            <p className="text-sm text-muted md:pt-1">{item.period}</p>
            <div>
              <h4 className="text-lg font-semibold tracking-tight">{item.role}</h4>
              <p className="text-[15px] text-ink-2">
                {item.org}
                {item.location && <span className="text-muted"> · {item.location}</span>}
              </p>
              <ul className="mt-3 space-y-1.5">
                {item.points.map((pt) => (
                  <li
                    key={pt}
                    className="relative pl-4 text-[15px] leading-relaxed text-muted before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-line"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Teaching, leading and organising."
      className="bg-surface"
    >
      <div className="space-y-16">
        <Timeline heading="Work" items={experience} />
        <Timeline heading="Leadership" items={leadership} />
      </div>
    </Section>
  );
}
