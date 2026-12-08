import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { personal } from "../data/portfolio";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none";

export default function Contact() {
  const form = useRef(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      form.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together." className="bg-surface">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-ink-2 md:text-xl">
            I'm looking for a graduate or junior software developer role. Whether you have a
            position, a project, or just want to talk tech, my inbox is open.
          </p>

          <button
            type="button"
            onClick={copyEmail}
            className="group mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-left shadow-sm ring-1 ring-black/5 transition hover:ring-black/10"
          >
            <span>
              <span className="block text-xs font-medium text-muted">Email</span>
              <span className="block text-[15px] font-medium">{personal.email}</span>
            </span>
            <span className="ml-2 text-muted group-hover:text-accent" aria-live="polite">
              {copied ? (
                <span className="inline-flex items-center gap-1 text-sm text-green-600">
                  <CheckIcon /> Copied
                </span>
              ) : (
                <CopyIcon />
              )}
            </span>
          </button>

          <div className="mt-6 flex gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-ink-2"
            >
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-ink-2"
            >
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form
            ref={form}
            onSubmit={sendEmail}
            className="space-y-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8"
          >
            <div>
              <label htmlFor="from_name" className="mb-1.5 block text-sm font-medium">
                Name
              </label>
              <input id="from_name" name="from_name" type="text" required autoComplete="name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="from_email" className="mb-1.5 block text-sm font-medium">
                Email
              </label>
              <input
                id="from_email"
                name="from_email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea id="message" name="message" rows={5} required className={`${inputClass} resize-none`} />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-full bg-accent py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <p className="min-h-5 text-center text-sm" role="status" aria-live="polite">
              {status === "sent" && (
                <span className="text-green-600">Thanks, your message has been sent.</span>
              )}
              {status === "error" && (
                <span className="text-red-600">
                  Something went wrong. Please email me at {personal.email}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
