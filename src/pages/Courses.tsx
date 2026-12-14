import { Check } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, RevealGroup, revealItem } from "../components/Reveal";
import { certifications, education } from "../data/site";

export default function Courses() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-36 pb-16 lg:px-10 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">EDUCATION</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Grounded in computer science.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
              From a B.Sc. in Computer Science to an MCA focused on machine learning, plus industry certifications in AI and cloud.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-(--color-ink) p-8 text-(--color-canvas) shadow-2xl sm:p-10">
              <p className="text-xs tracking-[0.2em] text-(--color-gold)">MCA · 2024–2026</p>
              <p className="mt-4 font-display text-6xl font-medium">8.63</p>
              <p className="mt-2 text-sm text-(--color-canvas)/60">CGPA — Data Structures and Algorithms, DBMS, Software Engineering, OOP, Operating Systems</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <RevealGroup className="grid gap-8 lg:grid-cols-3" stagger={0.1}>
            {education.map((c) => (
              <motion.div
                variants={revealItem}
                key={c.title}
                className="flex flex-col rounded-3xl border border-(--color-line) bg-(--color-canvas) p-8"
              >
                <p className="text-xs tracking-[0.2em] text-(--color-accent)">{c.date}</p>
                <h3 className="mt-4 font-display text-2xl font-medium">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-(--color-ink-soft)">{c.location}</p>
                <p className="mt-6 font-display text-3xl font-medium">{c.type}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">CERTIFICATIONS</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">Always learning.</h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2" stagger={0.06}>
            {certifications.map((f) => (
              <motion.div variants={revealItem} key={f.title} className="flex items-start gap-3">
                <Check className="mt-0.5 shrink-0 text-(--color-accent)" size={18} />
                <p className="text-sm text-(--color-ink-soft)">
                  <span className="font-medium text-(--color-ink)">{f.title}</span> — {f.issuer}
                </p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
