import { personal } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t-[2.5px] border-[#0A0A0A] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[#FAFAFA] opacity-50">
          © {new Date().getFullYear()} {personal.name}. Built with React + Vite + Tailwind.
        </p>
        <div className="flex gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#FAFAFA] opacity-50 hover:opacity-100 hover:text-[#FFE500] transition-colors"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#FAFAFA] opacity-50 hover:opacity-100 hover:text-[#FFE500] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="font-mono text-xs text-[#FAFAFA] opacity-50 hover:opacity-100 hover:text-[#FFE500] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
