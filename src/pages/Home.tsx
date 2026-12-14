import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "../lib/lenis";
import { Link } from "../lib/router";
import { MagneticButton } from "../components/MagneticButton";
import { FloatingShapes } from "../components/FloatingShapes";
import { Reveal, RevealGroup, revealItem } from "../components/Reveal";
import { achievements, projects, education, pressLogos, publication } from "../data/site";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function Home() {
  const heroImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = heroImgRef.current;
    if (!img) return;
    const tween = gsap.to(img, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: img, start: "top top", end: "bottom top", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    const triggers = gsap.utils.toArray<HTMLElement>(".reveal-gsap").map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-36 pb-24 lg:px-10 lg:pt-44">
        <FloatingShapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          >
            <motion.p
              variants={revealItem}
              className="text-xs font-medium tracking-[0.25em] text-(--color-accent)"
            >
              MACHINE LEARNING · NLP · EXPLAINABLE AI
            </motion.p>
            <motion.h1
              variants={revealItem}
              className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Building AI that can
              <br />
              explain <span className="italic text-(--color-accent)">itself</span>.
            </motion.h1>
            <motion.p variants={revealItem} className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
              Prachi Falke is an MCA graduate and published researcher building end-to-end machine learning
              and NLP systems — with a focus on fairness, interpretability and language models.
            </motion.p>
            <motion.div variants={revealItem} className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/speaking">
                <MagneticButton className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2">
                  See my research <ArrowRight size={16} />
                </MagneticButton>
              </Link>
              <Link
                to="/about"
                data-cursor="grow"
                className="inline-flex items-center gap-2 rounded-full border border-(--color-line) px-7 py-3.5 text-sm font-medium transition-colors hover:border-(--color-accent) hover:text-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
              >
                About me
              </Link>
            </motion.div>

            <motion.div variants={revealItem} className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
              <div>
                <p className="font-display text-2xl font-medium">8.63</p>
                <p className="text-xs text-(--color-ink-soft)">CGPA, MCA 2024–2026</p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium">1</p>
                <p className="text-xs text-(--color-ink-soft)">Published paper, IJISRT 2026</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="relative">
            <div ref={heroImgRef} className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <div className="flex aspect-[2/3] w-full items-center justify-center bg-gradient-to-br from-(--color-canvas-alt) to-(--color-line)">
                <span className="font-display text-[9rem] font-medium italic leading-none text-(--color-accent) sm:text-[12rem]">PF</span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: easeOutExpo }}
              className="absolute -bottom-6 -left-6 rounded-2xl bg-(--color-canvas) p-5 shadow-xl ring-1 ring-(--color-line) sm:-left-10"
            >
              <p className="font-display text-xl font-medium">Python</p>
              <p className="text-xs text-(--color-ink-soft)">PyTorch · LLM APIs · XAI</p>
            </motion.div>
          </div>
        </div>

        <Reveal delay={0.3} className="relative mt-24">
          <p className="text-center text-xs tracking-[0.2em] text-(--color-ink-soft)/70">TOOLKIT</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {pressLogos.map((p) => (
              <span key={p} className="font-display text-lg text-(--color-ink-soft)/50">
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Biography */}
      <section className="relative bg-(--color-canvas-alt) px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">BIOGRAPHY</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Models that are accurate — and accountable.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-(--color-ink-soft)">
              <p>
                I'm a Master of Computer Applications graduate (2024–2026, CGPA 8.63) with a focus on machine
                learning, deep learning and NLP, and strong Python foundations.
              </p>
              <p>
                I've built end-to-end pipelines — feature engineering, model training, evaluation and
                interpretability — and published an Explainable AI system for fair resume screening. I also
                work with PyTorch and LLM APIs (OpenAI, Claude, Gemini).
              </p>
              <p>
                Backed by solid software engineering in Java, SQL, testing and CI/CD, I'm looking to
                contribute to applied research on language models, reasoning, benchmarks and open-source AI.
              </p>
            </div>
            <Link
              to="/about"
              data-cursor="grow"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
            >
              More about me <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Achievements */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-center text-xs tracking-[0.2em] text-(--color-accent)">AT A GLANCE</p>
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

      {/* Books */}
      <section className="bg-(--color-ink) px-6 py-24 text-(--color-canvas) lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="text-xs tracking-[0.2em] text-(--color-gold)">PROJECTS</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Things I've built.
              </h2>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {projects.map((b) => (
              <motion.div
                variants={revealItem}
                key={b.title}
                className="flex flex-col rounded-2xl border border-(--color-canvas)/15 p-7 transition-colors hover:border-(--color-gold)"
              >
                <p className="text-xs tracking-wide text-(--color-gold)">{b.year}</p>
                <p className="mt-3 font-display text-xl font-medium">{b.title}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-(--color-canvas)/65">{b.blurb}</p>
                <p className="mt-5 text-xs text-(--color-canvas)/45">{b.stack}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Publication */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">PUBLICATION</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              {publication.title}
            </h2>
            <p className="mt-5 text-sm italic text-(--color-ink-soft)">
              {publication.venue} · DOI: {publication.doi}
            </p>
            <ul className="mt-6 space-y-3 text-lg leading-relaxed text-(--color-ink-soft)">
              {publication.points.map((p) => (
                <li key={p}>— {p}</li>
              ))}
            </ul>
            <a
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noreferrer"
              data-cursor="grow"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
            >
              Read the paper <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-(--color-accent)">EDUCATION</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Where I studied.
            </h2>
          </Reveal>

          <RevealGroup className="mt-12 divide-y divide-(--color-line) border-y border-(--color-line)" stagger={0.06}>
            {education.map((e) => (
              <motion.div
                variants={revealItem}
                key={e.title}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                  <span className="text-sm font-medium text-(--color-accent)">{e.date}</span>
                  <span className="font-display text-lg font-medium">{e.title}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-(--color-ink-soft)">
                  <span>{e.location}</span>
                  <span className="rounded-full border border-(--color-line) px-3 py-1 text-xs">{e.type}</span>
                </div>
              </motion.div>
            ))}
          </RevealGroup>

          <Reveal className="mt-10 text-center">
            <Link
              to="/courses"
              data-cursor="grow"
              className="inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
            >
              Certifications & more <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative overflow-hidden bg-(--color-ink) px-6 py-24 text-(--color-canvas) lg:px-10">
        <FloatingShapes />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.2em] text-(--color-gold)">OPEN TO OPPORTUNITIES</p>
          <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Let's build something thoughtful.
          </h2>
          <p className="mt-5 text-lg text-(--color-canvas)/65">
            Interested in applied research on language models, reasoning, benchmarks or open-source AI?
            I'd love to hear from you.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/contact">
              <MagneticButton className="inline-flex items-center gap-2 rounded-full bg-(--color-canvas) px-7 py-3.5 text-sm font-medium text-(--color-ink) transition-colors hover:bg-(--color-gold)">
                Get in touch <ArrowRight size={16} />
              </MagneticButton>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
