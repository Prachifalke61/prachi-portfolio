import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, RevealGroup, revealItem } from "../components/Reveal";
import { Link } from "../lib/router";
import { focusAreas, publication, skillGroups } from "../data/site";

export default function Speaking() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-36 pb-20 lg:px-10 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">RESEARCH & SKILLS</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Research built on transparency.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
              A published Explainable AI system for fair resume screening, plus the technical toolkit behind it.
            </p>
            <a
              href="https://doi.org/10.38124/ijisrt/26feb870" target="_blank" rel="noreferrer"
              data-cursor="grow"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2"
            >
              Read the paper <ArrowRight size={16} />
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-(--color-ink) p-8 text-(--color-canvas) shadow-2xl sm:p-10">
              <p className="text-xs tracking-[0.2em] text-(--color-gold)">PUBLISHED · FEB 2026</p>
              <p className="mt-4 font-display text-2xl font-medium leading-snug">{publication.title}</p>
              <p className="mt-4 text-sm text-(--color-canvas)/60">{publication.venue}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">RESEARCH INTERESTS</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2" stagger={0.08}>
            {focusAreas.map((topic, i) => (
              <motion.div
                variants={revealItem}
                key={topic}
                className="flex items-start gap-4 rounded-2xl border border-(--color-line) bg-(--color-canvas) p-6"
              >
                <span className="font-display text-2xl text-(--color-accent)">0{i + 1}</span>
                <p className="font-display text-xl font-medium leading-snug">{topic}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">TECHNICAL SKILLS</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              The toolkit.
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 divide-y divide-(--color-line) border-y border-(--color-line)" stagger={0.05}>
            {skillGroups.map((g) => (
              <motion.div variants={revealItem} key={g.title} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <span className="font-display text-lg font-medium text-(--color-accent)">{g.title}</span>
                <span className="text-sm leading-relaxed text-(--color-ink-soft)">{g.items}</span>
              </motion.div>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline">
              Discuss a collaboration <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
