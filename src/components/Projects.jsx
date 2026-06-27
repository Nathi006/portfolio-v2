import { projects } from "../data/portfolio";

function ProjectCard({ project }) {
  return (
    <div
      className="nb-card flex flex-col overflow-hidden"
      style={{ borderColor: "#0A0A0A" }}
    >
      {/* Coloured header band */}
      <div
        className="h-3 w-full border-b-[2.5px] border-[#0A0A0A]"
        style={{ background: project.color }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Year pill */}
        <span className="font-mono text-xs font-bold text-[#0A0A0A] opacity-50 mb-2">
          {project.year}
        </span>

        <h3 className="font-mono font-bold text-xl mb-2">{project.title}</h3>
        <p className="font-sans text-sm text-[#3a3a3a] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((t) => (
            <span
              key={t}
              className="nb-tag"
              style={{ background: project.color }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn bg-[#0A0A0A] text-[#FAFAFA] px-4 py-1.5 text-xs"
            >
              GitHub ↗
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn px-4 py-1.5 text-xs"
              style={{ background: project.color }}
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        <span
          className="section-label mb-10 block"
          style={{ color: "#FFE500", borderColor: "#FFE500" }}
        >
          Selected work
        </span>

        <h2 className="font-mono font-bold text-4xl text-[#FAFAFA] mb-10">
          Things I've built.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
