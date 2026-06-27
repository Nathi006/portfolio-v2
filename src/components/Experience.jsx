import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-6">
        <span className="section-label mb-10 block">Experience</span>

        <div className="grid md:grid-cols-2 gap-6">
          {experience.map((e, i) => (
            <div key={i} className="nb-card p-6">
              {/* accent line */}
              <div
                className="w-10 h-1.5 mb-4"
                style={{
                  background: ["#FFE500", "#FF3EA5", "#00D26A", "#FF6B35"][i % 4],
                  border: "1.5px solid #0A0A0A",
                }}
              />
              <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-50 mb-1">
                {e.period}
              </p>
              <h3 className="font-mono font-bold text-lg">{e.role}</h3>
              <p className="font-sans font-semibold text-sm mb-3 text-[#3a3a3a]">
                @ {e.company}
              </p>
              <p className="font-sans text-sm leading-relaxed">{e.description}</p>
            </div>
          ))}

          {/* "More soon" placeholder if only 1 experience */}
          {experience.length === 1 && (
            <div
              className="nb-card p-6 flex items-center justify-center"
              style={{ background: "#FFE500", minHeight: 180 }}
            >
              <p className="font-mono font-bold text-sm text-center opacity-60">
                More coming soon…
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
