import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { MagneticButton } from "../components/MagneticButton";
import { social } from "../data/site";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="px-6 pt-36 pb-24 lg:px-10 lg:pt-44">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="text-xs tracking-[0.2em] text-(--color-accent)">CONTACT</p>
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Let's start a conversation.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
            Open to research, ML engineering and collaboration opportunities. Call +91 74982 94794 or write below.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-(--color-accent)" />
              <a href="mailto:falkeprachi61@gmail.com" className="hover:text-(--color-accent)">
                falkeprachi61@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={18} className="text-(--color-accent)" />
              <span>Nagpur, Maharashtra, India</span>
            </div>
          </div>

          <div className="mt-10 flex gap-5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="grow"
                className="text-sm font-medium text-(--color-ink-soft) hover:text-(--color-accent)"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {submitted ? (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-(--color-line) bg-(--color-canvas-alt) p-12 text-center">
              <CheckCircle2 className="text-(--color-accent)" size={36} />
              <p className="font-display text-xl font-medium">Message sent</p>
              <p className="max-w-sm text-sm text-(--color-ink-soft)">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 rounded-3xl border border-(--color-line) bg-(--color-canvas-alt) p-8 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="c-name"
                    required
                    type="text"
                    className="w-full rounded-xl border border-(--color-line) bg-(--color-canvas) px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="c-email"
                    required
                    type="email"
                    className="w-full rounded-xl border border-(--color-line) bg-(--color-canvas) px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="mb-2 block text-sm font-medium">
                  Subject
                </label>
                <select
                  id="c-subject"
                  className="w-full rounded-xl border border-(--color-line) bg-(--color-canvas) px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
                >
                  <option>Job opportunity</option>
                  <option>Research collaboration</option>
                  <option>General inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="c-message"
                  required
                  rows={5}
                  className="w-full rounded-xl border border-(--color-line) bg-(--color-canvas) px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
                />
              </div>

              <MagneticButton
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-(--color-ink) px-8 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2"
              >
                Send message
              </MagneticButton>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
