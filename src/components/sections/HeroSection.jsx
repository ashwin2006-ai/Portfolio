import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react';
import {
  siCss,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPython,
  siReact,
} from 'simple-icons';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import LightTunnel from '../reactbits/LightTunnel';
import Magnet from '../reactbits/Magnet';
import TypingEffect from '../ui/TypingEffect';

function polarCoords(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: `${(50 + 50 * Math.cos(rad)).toFixed(2)}%`,
    y: `${(50 + 50 * Math.sin(rad)).toFixed(2)}%`,
  };
}

const SIZE_CLASSES = {
  md: {
    box: 'h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11',
    svg: 'h-3.5 w-3.5 sm:h-[18px] sm:w-[18px] md:h-5 md:w-5',
  },
  lg: {
    box: 'h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12',
    svg: 'h-4 w-4 sm:h-5 sm:w-5 md:h-[22px] md:w-[22px]',
  },
};

const RING_1_ICONS = [
  {
    label: 'React',
    path: siReact.path,
    lightColor: '#0891B2',
    darkColor: '#61DAFB',
    angle: -20,
    size: 'lg',
    floatDuration: 4.6,
    floatY: 5,
  },
  {
    label: 'Python',
    path: siPython.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
    angle: 160,
    size: 'lg',
    floatDuration: 5.1,
    floatY: -5,
  },
];

const RING_2_ICONS = [
  {
    label: 'JavaScript',
    path: siJavascript.path,
    lightColor: '#CA8A04',
    darkColor: '#F7DF1E',
    angle: -120,
    size: 'lg',
    floatDuration: 4.9,
    floatY: -6,
  },
  {
    label: 'Node.js',
    path: siNodedotjs.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
    angle: 15,
    size: 'md',
    floatDuration: 5.5,
    floatY: 6,
  },
  {
    label: 'GitHub',
    path: siGithub.path,
    lightColor: '#181717',
    darkColor: '#F8FAFC',
    angle: 130,
    size: 'lg',
    floatDuration: 5.2,
    floatY: -5,
  },
];

const RING_3_ICONS = [
  {
    label: 'HTML5',
    path: siHtml5.path,
    lightColor: '#E34F26',
    darkColor: '#F97316',
    angle: -45,
    size: 'md',
    floatDuration: 4.7,
    floatY: 5,
  },
  {
    label: 'CSS3',
    path: siCss.path,
    lightColor: '#4F46E5',
    darkColor: '#818CF8',
    angle: 50,
    size: 'md',
    floatDuration: 5.7,
    floatY: -5,
  },
];

function OrbitalLogo({ icon, isDark, delay, reduceMotion }) {
  const pos = polarCoords(icon.angle);
  const sizeSpec = SIZE_CLASSES[icon.size] || SIZE_CLASSES.md;

  return (
    <div
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: pos.x, top: pos.y }}
    >
      {/* Pop-up entrance wrapper: subtle opacity fade & scale-up */}
      <motion.div
        initial={
          reduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.45 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                type: 'spring',
                stiffness: 260,
                damping: 18,
                mass: 0.85,
                delay,
              }
        }
      >
        {/* Gentle vertical up-and-down floating animation without any rotation */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -icon.floatY, 0, icon.floatY, 0],
                }
          }
          transition={{
            duration: icon.floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay * 0.5,
          }}
        >
          <div
            title={icon.label}
            aria-label={icon.label}
            className={`flex items-center justify-center rounded-full border border-sky-200/85 bg-white/90 shadow-[0_8px_26px_-6px_rgba(37,99,235,0.22),0_0_20px_rgba(56,189,248,0.22),0_0_12px_rgba(124,58,237,0.16)] ring-1 ring-white/90 backdrop-blur-md transition-transform duration-300 hover:scale-110 dark:border-cyan-400/25 dark:bg-[#0b1328]/85 dark:shadow-[0_10px_28px_-6px_rgba(56,189,248,0.32),0_0_22px_rgba(139,92,246,0.22)] dark:ring-white/10 ${sizeSpec.box}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isDark ? icon.darkColor : icon.lightColor}
              className={sizeSpec.svg}
              aria-hidden="true"
            >
              <path d={icon.path} />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const prefersReducedMotion = Boolean(useReducedMotion());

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
      className="relative flex min-h-[100svh] w-full max-w-full min-w-0 flex-col justify-between overflow-x-clip bg-gradient-to-b from-[#f6f9ff] via-white to-[#f5f3ff] pb-4 pt-12 dark:from-[#091229] dark:via-[#05070e] dark:to-[#09081a] sm:pb-10 sm:pt-20 md:pt-28"
    >
      {/* Subtle architectural grid & Arctic Aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(186,230,253,0.3)_0%,rgba(221,214,254,0.22)_36%,transparent_75%)] dark:bg-[radial-gradient(ellipse_at_50%_45%,rgba(56,189,248,0.12)_0%,rgba(124,58,237,0.16)_38%,transparent_75%)]"
      />

      {/* React Bits LightTunnel interactive background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <LightTunnel
          cableColor={isDark ? '#38BDF8' : '#0284C7'}
          pulseColor={isDark ? '#A78BFA' : '#4F46E5'}
          tunnelColor={isDark ? '#2563EB' : '#1D4ED8'}
          tunnelOpacity={isDark ? 0.18 : 0.24}
          cableCount={56}
          pulseDensity={0.5}
          flowDirection="inward"
          fadeNear={0.55}
          fadeFar={2}
          opacity={isDark ? 0.72 : 0.78}
          lightMode={!isDark}
          mouseInteraction
          clickSurge
          intro
        />
      </div>

      {/* Top spacer for balanced vertical centering */}
      <div aria-hidden="true" className="hidden h-4 md:block sm:h-6" />

      {/* Centered Name-Focused Content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl min-w-0 flex-col items-center px-4 text-center md:static sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full flex-col items-center md:static"
        >
          {/* Availability Indicator */}
          <div className="relative z-10 mb-2.5 inline-flex max-w-full items-center gap-2 rounded-full border border-hairline-strong bg-card-glass px-3 py-1 text-[11px] font-medium text-ink-secondary sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-xs md:mb-0">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          {/* Orbital Stage around central ASHWIN heading */}
          <div className="relative mx-auto flex aspect-square w-[clamp(256px,82vw,376px)] items-center justify-center md:static md:aspect-auto md:h-auto md:w-full">
            {/* Concentric Orbital Rings & 7 Floating Tech Icons */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
            >
              <div className="relative flex h-full w-full items-center justify-center md:h-auto md:w-auto">
                {/* Inner Aurora Halo */}
                <div className="pointer-events-none absolute h-[40%] w-[40%] rounded-full border border-sky-300/35 md:h-[440px] md:w-[440px] lg:h-[500px] lg:w-[500px] dark:border-cyan-400/18">
                  <span className="absolute left-[14.6%] top-[14.6%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/75 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
                  <span className="absolute left-[85.4%] top-[85.4%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/75 shadow-[0_0_8px_rgba(167,139,250,0.7)]" />
                </div>

                {/* Orbit Ring 1 (static): React & Python */}
                <div className="pointer-events-none absolute h-[64%] w-[64%] rounded-full border border-cyan-300/45 shadow-[0_0_24px_rgba(56,189,248,0.09)] md:h-[540px] md:w-[540px] lg:h-[650px] lg:w-[650px] dark:border-cyan-400/22">
                  <span className="absolute left-[50%] top-[0%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/80 shadow-[0_0_8px_rgba(56,189,248,0.75)]" />

                  {RING_1_ICONS.map((icon, idx) => (
                    <OrbitalLogo
                      key={icon.label}
                      icon={icon}
                      isDark={isDark}
                      delay={0.1 + idx * 0.09}
                      reduceMotion={prefersReducedMotion}
                    />
                  ))}
                </div>

                {/* Orbit Ring 2 (static): JavaScript, Node.js, GitHub */}
                <div className="pointer-events-none absolute h-[82%] w-[82%] rounded-full border border-blue-300/40 md:h-[640px] md:w-[640px] lg:h-[800px] lg:w-[800px] dark:border-sky-400/20">
                  <span className="absolute left-[50%] top-[100%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/75" />

                  {RING_2_ICONS.map((icon, idx) => (
                    <OrbitalLogo
                      key={icon.label}
                      icon={icon}
                      isDark={isDark}
                      delay={0.1 + (RING_1_ICONS.length + idx) * 0.09}
                      reduceMotion={prefersReducedMotion}
                    />
                  ))}
                </div>

                {/* Orbit Ring 3 (static): HTML5 & CSS3 */}
                <div className="pointer-events-none absolute h-full w-full rounded-full border border-dashed border-violet-300/40 md:h-[730px] md:w-[730px] lg:h-[950px] lg:w-[950px] dark:border-purple-400/18">
                  <span className="absolute left-[50%] top-[0%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.65)]" />

                  {RING_3_ICONS.map((icon, idx) => (
                    <OrbitalLogo
                      key={icon.label}
                      icon={icon}
                      isDark={isDark}
                      delay={
                        0.1 +
                        (RING_1_ICONS.length + RING_2_ICONS.length + idx) * 0.09
                      }
                      reduceMotion={prefersReducedMotion}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Central Readability Scrim so ASHWIN heading stays crisp & unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.82)_0%,rgba(246,249,255,0.48)_26%,transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(5,7,14,0.88)_0%,rgba(5,7,14,0.64)_30%,transparent_58%)]"
            />

            {/* Visually Dominant Name + Role inside Inner Halo */}
            <div className="relative z-10 flex max-w-[164px] flex-col items-center min-[375px]:max-w-[186px] md:max-w-4xl">
              <h1 className="bg-gradient-to-br from-slate-900 via-blue-700 to-violet-600 bg-clip-text font-display text-[1.6rem] font-extrabold leading-[1.04] tracking-tight text-transparent min-[375px]:text-[1.95rem] min-[414px]:text-[2.15rem] sm:text-5xl md:mt-8 md:text-7xl lg:text-[5.25rem] dark:from-white dark:via-blue-200 dark:to-cyan-300">
                {PERSONAL_INFO.name}
              </h1>

              {/* Animated Professional Role */}
              <div className="mt-1.5 flex min-h-[1.75rem] items-center justify-center font-mono text-[10.5px] font-semibold leading-tight text-blue-600 min-[375px]:text-xs sm:mt-2 sm:text-base md:mt-6 md:min-h-[2rem] md:text-xl dark:text-cyan-400">
                <TypingEffect words={PERSONAL_INFO.roles} />
              </div>
            </div>
          </div>

          {/* Short Introduction */}
          <p className="relative z-10 mt-2.5 max-w-sm text-[13px] leading-relaxed text-ink-secondary sm:mt-4 sm:max-w-md sm:text-base md:mt-6 md:max-w-[430px] lg:max-w-xl md:text-lg">
            {PERSONAL_INFO.heroSummary}
          </p>

          {/* Two Primary Hero Buttons with React Bits Magnet */}
          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4 md:mt-10">
            <Magnet padding={40} magnetStrength={3.5} scale={1.03}>
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnet>

            <Magnet padding={40} magnetStrength={3.5} scale={1.03}>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-card-glass px-6 py-3.5 text-sm font-semibold text-ink-primary transition hover:-translate-y-0.5 hover:border-blue-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                Get in Touch
              </a>
            </Magnet>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mt-3 flex justify-center sm:mt-6 md:mt-10">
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
