import { ArrowRight } from "lucide-react";
import { Link } from "../lib/router";
import { Reveal, RevealGroup, revealItem } from "../components/Reveal";
import { MagneticButton } from "../components/MagneticButton";
import { motion } from "motion/react";
import { achievements, publication } from "../data/site";

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-36 pb-20 lg:px-10 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">ABOUT ME</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Curious about how models decide.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
              MCA graduate and published researcher working on machine learning, NLP and explainable, fair AI.
            </p>
            <Link to="/contact" className="mt-8 inline-block">
              <MagneticButton className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2">
                Get in touch <ArrowRight size={16} />
              </MagneticButton>
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-(--color-canvas-alt) to-(--color-line) shadow-2xl">
              <span className="font-display text-[10rem] font-medium italic leading-none text-(--color-accent)">PF</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-(--color-ink-soft)">
          <Reveal>
            <p className="font-display text-2xl font-medium text-(--color-ink)">
              I like machine learning that can show its work.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              I'm a Master of Computer Applications graduate (2024–2026, CGPA 8.63) with a focus on machine
              learning, deep learning and NLP, and excellent Python programming skills. My published work, in
              IJISRT 2026, is an Explainable AI system for fair resume screening.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              I have hands-on experience building end-to-end ML and NLP pipelines — feature engineering, model
              training, evaluation and interpretability — and working knowledge of PyTorch and LLM APIs
              (OpenAI, Claude, Gemini), on top of strong software engineering foundations in Java, SQL,
              testing and CI/CD.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              I'm seeking to contribute to applied research on language models, reasoning, benchmarks and
              open-source AI. Based in Nagpur, Maharashtra, India.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-center text-xs tracking-[0.2em] text-(--color-accent)">BY THE NUMBERS</p>
          </Reveal>
          <RevealGroup className="mt-10 grid grid-cols-2 gap-10 sm:grid-cols-4" stagger={0.1}>
            {achievements.map((a) => (
              <motion.div variants={revealItem} key={a.label} className="border-l-2 border-(--color-line) pl-5">
                <p className="font-display text-4xl font-medium text-(--color-accent) sm:text-5xl">{a.number}</p>
                <p className="mt-2 text-sm leading-snug text-(--color-ink-soft)">{a.label}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-(--color-ink) px-6 py-24 text-(--color-canvas) lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-gold)">PUBLISHED RESEARCH</p>
            <p className="mt-5 font-display text-3xl font-medium leading-snug">{publication.title}</p>
            <p className="mt-4 text-sm text-(--color-canvas)/60">{publication.venue} · DOI: {publication.doi}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
