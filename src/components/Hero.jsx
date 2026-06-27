import { personal, skills } from "../data/portfolio";

// Repeating skills marquee
function Marquee() {
  const doubled = [...skills, ...skills]; // duplicate for seamless loop
  return (
    <div className="overflow-hidden border-t-[2.5px] border-b-[2.5px] border-[#0A0A0A] bg-[#FF3EA5] py-2 mt-10">
      <div className="marquee-track">
        {doubled.map((s, i) => (
          <span key={i} className="font-mono font-bold text-white text-sm flex items-center gap-3">
            <span
              className="inline-block w-2.5 h-2.5 border border-white"
              style={{ background: s.color }}
            />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="bg-[#FAFAFA] pt-16 pb-0" id="hero">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Left: text */}
          <div className="flex-1">
            {/* eyebrow */}
            <span className="section-label mb-6 block">Available for work</span>

            <h1 className="font-mono font-bold text-5xl md:text-7xl leading-none tracking-tight mb-4">
              {personal.name.split(" ").map((word, i) => (
                <span key={i} className="block">
                  {i === 1 ? (
                    <span className="relative inline-block">
                      <span className="relative z-10">{word}</span>
                      <span
                        className="absolute bottom-1 left-0 w-full h-4 bg-[#FFE500] -z-0"
                        aria-hidden
                      />
                    </span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h1>

            <p className="font-sans text-xl md:text-2xl font-medium mt-6 mb-2 text-[#0A0A0A]">
              {personal.role}
            </p>
            <p className="font-sans text-base text-[#3a3a3a] max-w-md leading-relaxed">
              {personal.tagline}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects" className="nb-btn bg-[#FFE500] px-6 py-3 text-sm">
                See my work ↓
              </a>
              <a href="#contact" className="nb-btn bg-[#0A0A0A] text-[#FAFAFA] px-6 py-3 text-sm">
                Get in touch →
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold underline hover:text-[#FF3EA5]"
              >
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold underline hover:text-[#FF3EA5]"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="font-mono text-xs font-bold underline hover:text-[#FF3EA5]"
              >
                Email
              </a>
            </div>
          </div>

          {/* Right: avatar box */}
          <div className="relative flex-shrink-0">
            <div
              className="w-56 h-56 md:w-72 md:h-72 border-[2.5px] border-[#0A0A0A] bg-[#FFE500] flex items-center justify-center overflow-hidden"
              style={{ boxShadow: "8px 8px 0px #0A0A0A" }}
            >
              {personal.avatar ? (
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                /* Placeholder geometric face */
                <svg viewBox="0 0 200 200" width="200" height="200" xmlns="http://www.w3.org/2000/svg">
                  <rect x="50" y="30" width="100" height="120" fill="#0A0A0A" rx="4" />
                  <rect x="65" y="55" width="25" height="20" fill="#FFE500" rx="2" />
                  <rect x="110" y="55" width="25" height="20" fill="#FFE500" rx="2" />
                  <rect x="75" y="110" width="50" height="8" fill="#FFE500" rx="2" />
                  <rect x="70" y="150" width="25" height="40" fill="#0A0A0A" />
                  <rect x="105" y="150" width="25" height="40" fill="#0A0A0A" />
                  <rect x="30" y="90" width="20" height="60" fill="#0A0A0A" />
                  <rect x="150" y="90" width="20" height="60" fill="#0A0A0A" />
                </svg>
              )}
            </div>
            {/* decorative dot */}
            <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-[#FF3EA5] border-2 border-[#0A0A0A]" />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
