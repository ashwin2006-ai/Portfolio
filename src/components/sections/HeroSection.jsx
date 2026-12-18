import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import TypingEffect from '../ui/TypingEffect';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full max-w-full min-w-0 flex-col justify-between overflow-x-clip bg-gradient-to-b from-blue-50/55 via-white to-white pb-8 pt-24 dark:from-[#091229] dark:via-[#05070e] dark:to-[#05070e] sm:pb-10 sm:pt-28"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Top spacer for balanced vertical centering */}
      <div aria-hidden="true" className="h-4 sm:h-6" />

      {/* Centered Name-Focused Content */}
      <div className="relative mx-auto w-full max-w-4xl min-w-0 px-4 text-center sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          {/* Availability Indicator */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-hairline-strong bg-card-glass px-3.5 py-1.5 text-xs font-medium text-ink-secondary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          {/* Visually Dominant Name */}
          <h1 className="mt-8 bg-gradient-to-br from-slate-900 via-blue-700 to-cyan-600 bg-clip-text font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-transparent dark:from-white dark:via-blue-200 dark:to-cyan-300 sm:text-7xl lg:text-[5.25rem]">
            {PERSONAL_INFO.name}
          </h1>

          {/* Animated Professional Role */}
          <div className="mt-6 flex min-h-[2rem] items-center justify-center font-mono text-base font-semibold text-blue-600 dark:text-cyan-400 sm:text-xl">
            <TypingEffect words={PERSONAL_INFO.roles} />
          </div>

          {/* Short Introduction */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PERSONAL_INFO.heroSummary}
          </p>

          {/* Two Primary Hero Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-card-glass px-6 py-3.5 text-sm font-semibold text-ink-primary transition hover:-translate-y-0.5 hover:border-blue-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Mail className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative mt-10 flex justify-center">
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-ink-muted transition hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-cyan-400"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em]">
            SCROLL
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-card-glass transition group-hover:border-blue-500/40"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
