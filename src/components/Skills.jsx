import { skills } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools of the trade.">
      <div className="border-t border-hairline">
        {skills.map((s, i) => (
          <Reveal
            key={s.group}
            delay={i * 50}
            className="grid gap-3 border-b border-hairline py-6 md:grid-cols-[13rem_1fr] md:gap-10"
          >
            <h3 className="text-[15px] font-semibold md:pt-1">{s.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="rounded-full bg-surface px-3.5 py-1.5 text-sm text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
