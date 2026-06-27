import { useState } from "react";
import { personal } from "../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-[#FF3EA5]">
      <div className="max-w-6xl mx-auto px-6">
        <span
          className="section-label mb-10 block"
          style={{ borderColor: "#0A0A0A" }}
        >
          Get in touch
        </span>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: big message */}
          <div>
            <h2 className="font-mono font-bold text-4xl md:text-5xl leading-tight mb-6">
              Let's work
              <br />
              together.
            </h2>
            <p className="font-sans text-base leading-relaxed mb-8 max-w-sm">
              Whether it's a project, an internship, or just a chat about tech —
              my inbox is open.
            </p>

            {/* Email copy button */}
            <button
              onClick={copyEmail}
              className="nb-btn bg-[#0A0A0A] text-[#FFE500] px-6 py-3 text-sm"
            >
              {copied ? "Copied! ✓" : `${personal.email} — copy`}
            </button>

            {/* Social row */}
            <div className="flex gap-4 mt-6">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn bg-[#FAFAFA] px-4 py-2 text-xs"
              >
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn bg-[#FAFAFA] px-4 py-2 text-xs"
              >
                LinkedIn
              </a>
              {personal.twitter && (
                <a
                  href={personal.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn bg-[#FAFAFA] px-4 py-2 text-xs"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>

          {/* Right: quick contact form (static — wire up to Formspree / EmailJS) */}
          <div
            className="nb-card p-6"
            style={{ background: "#FAFAFA" }}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-widest mb-4 opacity-50">
              Send a quick message
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your name"
                className="nb-input w-full px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                placeholder="your@email.com"
                className="nb-input w-full px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                placeholder="What's on your mind?"
                className="nb-input w-full px-4 py-2.5 text-sm resize-none"
              />
              {/* TODO: wire to Formspree / EmailJS / your backend */}
              <button className="nb-btn bg-[#FFE500] w-full py-3 text-sm">
                Send message →
              </button>
            </div>
            <p className="font-mono text-xs opacity-40 mt-3 text-center">
              Form is a template — connect it to your backend
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
