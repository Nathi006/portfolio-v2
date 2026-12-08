import Reveal from "./Reveal";

export default function Section({ id, eyebrow, title, intro, className = "", children }) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent">{eyebrow}</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
