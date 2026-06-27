import { personal, skills, education } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-6">
        <span className="section-label mb-10 block">About me</span>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Bio card */}
          <div
            className="nb-card p-8"
            style={{ background: "#FFE500" }}
          >
            <h2 className="font-mono font-bold text-3xl mb-4 leading-tight">
              Hey, I'm {personal.name.split(" ")[0]}.
            </h2>
            <p className="font-sans text-base leading-relaxed mb-4">
              {personal.bio}
            </p>
            <p className="font-mono text-sm font-bold">
              📍 {personal.location}
            </p>
          </div>

          {/* Skills grid */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest mb-4 opacity-60">
              Tech I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s.name}
                  className="nb-tag"
                  style={{ background: s.color }}
                >
                  {s.name}
                </span>
              ))}
            </div>

            {/* Education */}
            <div className="mt-8">
              <p className="font-mono text-xs font-bold uppercase tracking-widest mb-4 opacity-60">
                Education
              </p>
              {education.map((e, i) => (
                <div key={i} className="nb-card p-5 mb-3">
                  <p className="font-mono font-bold text-sm">{e.degree}</p>
                  <p className="font-sans text-sm text-[#3a3a3a]">{e.school}</p>
                  <p className="font-mono text-xs font-bold mt-1 text-[#FF3EA5]">
                    {e.period}
                  </p>
                  {e.note && (
                    <p className="font-sans text-xs mt-2 opacity-70">{e.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
