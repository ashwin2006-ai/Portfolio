import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons';
import { useTheme } from '../../hooks/useTheme';
import Antigravity from '../reactbits/Antigravity';
import BlurText from '../reactbits/BlurText';
import GradientText from '../reactbits/GradientText';
import Magnet from '../reactbits/Magnet';

const HERO_DESCRIPTION =
  'Building intelligent applications and beautiful digital experiences through AI and full-stack development.';

const VSCODE_PATH =
  'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z';

function polarCoords(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: `${(50 + 50 * Math.cos(rad)).toFixed(2)}%`,
    y: `${(50 + 50 * Math.sin(rad)).toFixed(2)}%`,
  };
}

const SIZE_CLASSES = {
  sm: {
    box: 'h-5 w-5 sm:h-7 sm:w-7 md:h-9 md:w-9 lg:h-10 lg:w-10',
    svg: 'h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 md:h-[18px] md:w-[18px]',
  },
  md: {
    box: 'h-[22px] w-[22px] sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-11 lg:w-11',
    svg: 'h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5',
  },
  lg: {
    box: 'h-6 w-6 sm:h-9 sm:w-9 md:h-11 md:w-11 lg:h-12 lg:w-12',
    svg: 'h-3.5 w-3.5 sm:h-[18px] sm:w-[18px] md:h-[22px] md:w-[22px]',
  },
};

const RING_1_ICONS = [
  {
    label: 'React',
    path: siReact.path,
    lightColor: '#0891B2',
    darkColor: '#61DAFB',
    angle: 0,
    size: 'lg',
    floatDuration: 4.4,
    floatY: 6,
    floatX: 2.5,
    floatRotate: 12,
  },
  {
    label: 'TypeScript',
    path: siTypescript.path,
    lightColor: '#2563EB',
    darkColor: '#3B82F6',
    angle: 90,
    size: 'md',
    floatDuration: 5.0,
    floatY: -5,
    floatX: -2.5,
    floatRotate: 4,
  },
  {
    label: 'Python',
    path: siPython.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
    angle: 180,
    size: 'lg',
    floatDuration: 4.7,
    floatY: 6,
    floatX: -3,
    floatRotate: 6,
  },
  {
    label: 'Tailwind CSS',
    path: siTailwindcss.path,
    lightColor: '#0284C7',
    darkColor: '#38BDF8',
    angle: 270,
    size: 'md',
    floatDuration: 5.3,
    floatY: -6,
    floatX: 3,
    floatRotate: 9,
  },
];

const RING_2_ICONS = [
  {
    label: 'JavaScript',
    path: siJavascript.path,
    lightColor: '#CA8A04',
    darkColor: '#F7DF1E',
    angle: -144,
    size: 'lg',
    floatDuration: 4.6,
    floatY: -6,
    floatX: 3,
    floatRotate: 4,
  },
  {
    label: 'Next.js',
    path: siNextdotjs.path,
    lightColor: '#0F172A',
    darkColor: '#F8FAFC',
    angle: -72,
    size: 'sm',
    floatDuration: 4.9,
    floatY: 5,
    floatX: 2.5,
    floatRotate: 5,
  },
  {
    label: 'Node.js',
    path: siNodedotjs.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
    angle: 0,
    size: 'md',
    floatDuration: 5.2,
    floatY: 6,
    floatX: -3,
    floatRotate: 7,
  },
  {
    label: 'MongoDB',
    path: siMongodb.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
    angle: 72,
    size: 'md',
    floatDuration: 5.0,
    floatY: -6,
    floatX: 3,
    floatRotate: 8,
  },
  {
    label: 'Docker',
    path: siDocker.path,
    lightColor: '#2563EB',
    darkColor: '#38BDF8',
    angle: 144,
    size: 'lg',
    floatDuration: 4.5,
    floatY: -6,
    floatX: -3.5,
    floatRotate: 8,
  },
];

const RING_3_ICONS = [
  {
    label: 'HTML5',
    path: siHtml5.path,
    lightColor: '#E34F26',
    darkColor: '#F97316',
    angle: -162,
    size: 'md',
    floatDuration: 4.4,
    floatY: -5,
    floatX: 2,
    floatRotate: 5,
  },
  {
    label: 'CSS3',
    path: siCss.path,
    lightColor: '#4F46E5',
    darkColor: '#818CF8',
    angle: -90,
    size: 'md',
    floatDuration: 5.2,
    floatY: 6,
    floatX: 2.5,
    floatRotate: 5,
  },
  {
    label: 'Express.js',
    path: siExpress.path,
    lightColor: '#0F172A',
    darkColor: '#F8FAFC',
    angle: -18,
    size: 'sm',
    floatDuration: 5.6,
    floatY: 5,
    floatX: -2.5,
    floatRotate: 4,
  },
  {
    label: 'PostgreSQL',
    path: siPostgresql.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
    angle: 54,
    size: 'sm',
    floatDuration: 5.8,
    floatY: 5,
    floatX: -2,
    floatRotate: 6,
  },
  {
    label: 'Git',
    path: siGit.path,
    lightColor: '#DC2626',
    darkColor: '#F87171',
    angle: 126,
    size: 'md',
    floatDuration: 4.8,
    floatY: -5,
    floatX: -2.5,
    floatRotate: 9,
  },
];

const RING_4_ICONS = [
  {
    label: 'GitHub',
    path: siGithub.path,
    lightColor: '#181717',
    darkColor: '#F8FAFC',
    angle: -150,
    size: 'lg',
    floatDuration: 5.5,
    floatY: 6,
    floatX: 3,
    floatRotate: 6,
  },
  {
    label: 'Vite',
    path: siVite.path,
    lightColor: '#7C3AED',
    darkColor: '#A78BFA',
    angle: -90,
    size: 'md',
    floatDuration: 4.3,
    floatY: -5,
    floatX: -3,
    floatRotate: 10,
  },
  {
    label: 'Firebase',
    path: siFirebase.path,
    lightColor: '#EA580C',
    darkColor: '#FB923C',
    angle: -30,
    size: 'sm',
    floatDuration: 5.7,
    floatY: 5,
    floatX: 2.5,
    floatRotate: 7,
  },
  {
    label: 'Figma',
    path: siFigma.path,
    lightColor: '#E11D48',
    darkColor: '#FB7185',
    angle: 30,
    size: 'md',
    floatDuration: 4.9,
    floatY: -6,
    floatX: -2.5,
    floatRotate: 10,
  },
  {
    label: 'VS Code',
    path: VSCODE_PATH,
    lightColor: '#0284C7',
    darkColor: '#38BDF8',
    angle: 90,
    size: 'lg',
    floatDuration: 5.1,
    floatY: 6,
    floatX: 3,
    floatRotate: 5,
  },
  {
    label: 'Linux',
    path: siLinux.path,
    lightColor: '#B45309',
    darkColor: '#FACC15',
    angle: 150,
    size: 'sm',
    floatDuration: 5.9,
    floatY: -5,
    floatX: -2,
    floatRotate: 6,
  },
];

function OrbitalLogo({
  icon,
  isDark,
  delay,
  counterClass,
  reduceMotion,
}) {
  const pos = polarCoords(icon.angle);
  const sizeSpec = SIZE_CLASSES[icon.size] || SIZE_CLASSES.md;

  return (
    <div
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: pos.x, top: pos.y }}
    >
      {/* Wrapper 1: Counter-rotates against parent orbital ring so logo stays upright */}
      <div className={counterClass}>
        {/* Wrapper 2: Staggered spring-bounce pop-up entrance */}
        <motion.div
          initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  type: 'spring',
                  stiffness: 290,
                  damping: 16,
                  mass: 0.85,
                  delay,
                }
          }
        >
          {/* Wrapper 3: Independent gentle float and subtle tilt rotation */}
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [-icon.floatY, icon.floatY, -icon.floatY],
                    x: [-icon.floatX, icon.floatX, -icon.floatX],
                    rotate: [-icon.floatRotate, icon.floatRotate, -icon.floatRotate],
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
              className={`group relative flex items-center justify-center rounded-full border border-sky-200/85 bg-white/90 shadow-[0_8px_26px_-6px_rgba(37,99,235,0.24),0_0_20px_rgba(56,189,248,0.24),0_0_12px_rgba(139,92,246,0.16)] ring-1 ring-white/90 backdrop-blur-md transition-transform duration-300 hover:scale-110 dark:border-cyan-400/25 dark:bg-[#0b1328]/85 dark:shadow-[0_10px_28px_-6px_rgba(56,189,248,0.34),0_0_22px_rgba(139,92,246,0.22)] dark:ring-white/10 ${sizeSpec.box}`}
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
    </div>
  );
}

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const reduceMotion = Boolean(useReducedMotion());

  const [entered, setEntered] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  const [nameSettled, setNameSettled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (entered) return undefined;
    const rafId = window.requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [entered]);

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
      className="relative box-border flex min-h-[100svh] w-full max-w-full min-w-0 flex-col justify-between overflow-x-clip bg-gradient-to-b from-[#f6f9ff] via-[#ffffff] to-[#f4f1ff] pb-6 pt-12 dark:from-[#060916] dark:via-[#05070e] dark:to-[#0c0a1d] sm:pb-8 sm:pt-16 md:pb-10 md:pt-24"
    >
      {/* Arctic Aurora Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(186,230,253,0.34)_0%,rgba(221,214,254,0.24)_34%,rgba(191,219,254,0.16)_58%,transparent_80%)] dark:bg-[radial-gradient(ellipse_at_50%_42%,rgba(56,189,248,0.14)_0%,rgba(124,58,237,0.18)_38%,transparent_76%)]"
      />

      {/* React Bits Antigravity Subtle Interactive Aurora Particles */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <Antigravity
          count={460}
          magnetRadius={9}
          ringRadius={6}
          waveSpeed={0.32}
          waveAmplitude={0.85}
          particleSize={0.72}
          lerpSpeed={0.05}
          rotationSpeed={0.03}
          colors={
            isDark
              ? ['#38bdf8', '#60a5fa', '#a78bfa', '#22d3ee']
              : ['#0ea5e9', '#3b82f6', '#8b5cf6', '#6366f1']
          }
          colorMode="conic"
          autoAnimate={true}
          interactive={true}
          clickBurst={true}
          intro={true}
          lightMode={!isDark}
          ambient={isDark ? 0.28 : 0.34}
          opacity={isDark ? 0.65 : 0.52}
          particleShape="capsule"
          particleVariance={0.8}
          fieldStrength={8}
        />
      </div>

      <div aria-hidden="true" className="hidden h-4 md:block sm:h-6" />

      {/* Centered Hero Introduction & Responsive Orbital Stage */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center px-4 text-center md:static sm:px-6">
        {/* On mobile (<768px), .hero-solar-hub scales with clamp() to fit 320px-430px screens cleanly; on md+ it expands across the full hero */}
        <div className="relative mx-auto flex aspect-square w-[clamp(276px,84vw,360px)] items-center justify-center md:static md:aspect-auto md:h-auto md:w-full">
          {/* 4 Rotating Concentric Orbital Rings & 20 Planetary Tech Icons */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center md:inset-0"
          >
            <div className="relative flex h-full w-full items-center justify-center md:h-auto md:w-auto">
              {/* Inner Sun Halo around ASHWIN */}
              <div className="pointer-events-none absolute h-[38%] w-[38%] rounded-full border border-sky-300/35 shadow-[0_0_32px_rgba(56,189,248,0.12)] md:h-[420px] md:w-[420px] lg:h-[480px] lg:w-[480px] dark:border-cyan-400/18">
                <span className="absolute left-[14.6%] top-[14.6%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/75 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
                <span className="absolute left-[85.4%] top-[85.4%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/75 shadow-[0_0_10px_rgba(167,139,250,0.7)]" />
              </div>

              {/* Orbit Ring 1 (38s clockwise): 4 icons */}
              <div className="pointer-events-none absolute h-[54%] w-[54%] rounded-full border border-cyan-300/45 shadow-[0_0_24px_rgba(56,189,248,0.09)] md:h-[500px] md:w-[500px] lg:h-[640px] lg:w-[640px] animate-hero-orbit-r1 dark:border-cyan-400/22">
                <span className="absolute left-[29.3%] top-[5%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/80 shadow-[0_0_8px_rgba(56,189,248,0.75)]" />
                <span className="absolute left-[70.7%] top-[95%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/80" />

                {RING_1_ICONS.map((icon, idx) => (
                  <OrbitalLogo
                    key={icon.label}
                    icon={icon}
                    isDark={isDark}
                    delay={0.12 + idx * 0.045}
                    counterClass="animate-hero-orbit-r1-counter"
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>

              {/* Orbit Ring 2 (52s counter-clockwise): 5 icons */}
              <div className="pointer-events-none absolute h-[69%] w-[69%] rounded-full border border-blue-300/40 md:h-[580px] md:w-[580px] lg:h-[760px] lg:w-[760px] animate-hero-orbit-r2 dark:border-sky-400/20">
                <span className="absolute left-[50%] top-[0%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/75 shadow-[0_0_10px_rgba(34,211,238,0.7)] sm:h-2 sm:w-2" />
                <span className="absolute left-[50%] top-[100%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/75" />

                {RING_2_ICONS.map((icon, idx) => (
                  <OrbitalLogo
                    key={icon.label}
                    icon={icon}
                    isDark={isDark}
                    delay={0.12 + (RING_1_ICONS.length + idx) * 0.045}
                    counterClass="animate-hero-orbit-r2-counter"
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>

              {/* Orbit Ring 3 (66s clockwise): 5 icons */}
              <div className="pointer-events-none absolute h-[84%] w-[84%] rounded-full border border-indigo-300/35 md:h-[660px] md:w-[660px] lg:h-[880px] lg:w-[880px] animate-hero-orbit-r3 dark:border-indigo-400/18">
                <span className="absolute left-[22%] top-[8.6%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/75" />
                <span className="absolute left-[78%] top-[91.4%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/70 shadow-[0_0_10px_rgba(167,139,250,0.65)] sm:h-2 sm:w-2" />

                {RING_3_ICONS.map((icon, idx) => (
                  <OrbitalLogo
                    key={icon.label}
                    icon={icon}
                    isDark={isDark}
                    delay={
                      0.12 +
                      (RING_1_ICONS.length + RING_2_ICONS.length + idx) * 0.045
                    }
                    counterClass="animate-hero-orbit-r3-counter"
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>

              {/* Orbit Ring 4 (82s counter-clockwise): 6 icons */}
              <div className="pointer-events-none absolute h-full w-full rounded-full border border-dashed border-violet-300/40 md:h-[730px] md:w-[730px] lg:h-[960px] lg:w-[960px] xl:h-[1020px] xl:w-[1020px] animate-hero-orbit-r4 dark:border-purple-400/16">
                <span className="absolute left-[50%] top-[0%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/65 shadow-[0_0_10px_rgba(56,189,248,0.65)] sm:h-2 sm:w-2" />
                <span className="absolute left-[50%] top-[100%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/65 sm:h-2 sm:w-2" />

                {RING_4_ICONS.map((icon, idx) => (
                  <OrbitalLogo
                    key={icon.label}
                    icon={icon}
                    isDark={isDark}
                    delay={
                      0.12 +
                      (RING_1_ICONS.length +
                        RING_2_ICONS.length +
                        RING_3_ICONS.length +
                        idx) *
                        0.045
                    }
                    counterClass="animate-hero-orbit-r4-counter"
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Central Readability Halo keeping foreground text clean and unobstructed */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(246,249,255,0.74)_28%,transparent_54%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(5,7,14,0.88)_0%,rgba(6,9,22,0.68)_28%,transparent_54%)]"
          />

          {/* Centered Title Stack inside Inner Halo */}
          <div className="relative z-10 flex max-w-[126px] flex-col items-center min-[375px]:max-w-[152px] sm:max-w-[172px] md:max-w-2xl">
            {/* Small Introduction */}
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border border-sky-200/85 bg-white/85 px-2.5 py-1 backdrop-blur-md transition-all duration-500 ease-out motion-reduce:transition-none sm:gap-2 sm:px-3.5 md:px-4 md:py-1.5 dark:border-cyan-400/25 dark:bg-white/[0.05] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-indigo-700 min-[375px]:text-[10px] md:text-xs md:tracking-[0.26em] dark:text-cyan-300">
                HELLO, I&apos;M
              </span>
            </div>

            {/* Main Name Heading: BlurText entrance + GradientText highlight */}
            <h1 className="mt-2 grid place-items-center text-center font-display text-[1.45rem] font-black leading-none tracking-[0.06em] min-[375px]:mt-2.5 min-[375px]:text-[1.75rem] min-[414px]:text-[1.95rem] md:mt-6 md:text-7xl md:tracking-[0.08em] lg:text-8xl">
              <span
                className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:hidden ${
                  nameSettled ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
                aria-hidden={nameSettled}
              >
                <BlurText
                  text="ASHWIN"
                  delay={45}
                  animateBy="letters"
                  direction="bottom"
                  stepDuration={0.28}
                  blur={8}
                  trigger="load"
                  color={isDark ? '#38bdf8' : '#2563eb'}
                  onAnimationComplete={() => setNameSettled(true)}
                  className="justify-center font-display text-[1.45rem] font-black leading-none tracking-[0.06em] min-[375px]:text-[1.75rem] min-[414px]:text-[1.95rem] md:text-7xl md:tracking-[0.08em] lg:text-8xl"
                />
              </span>
              <span
                className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:opacity-100 ${
                  nameSettled ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <GradientText
                  colors={
                    isDark
                      ? ['#38bdf8', '#60a5fa', '#a78bfa', '#c084fc']
                      : ['#0284c7', '#2563eb', '#6d28d9', '#7c3aed']
                  }
                  animationSpeed={7}
                  variant="linear"
                  followPointer={true}
                  glow={isDark ? 0.28 : 0.14}
                  className="leading-none"
                >
                  ASHWIN
                </GradientText>
              </span>
            </h1>

            {/* Professional Title */}
            <h2
              className={`mt-1.5 font-display text-[10px] font-bold leading-snug tracking-tight text-slate-800 transition-all duration-500 delay-200 ease-out motion-reduce:transition-none min-[375px]:mt-2 min-[375px]:text-[11px] md:mt-4 md:text-2xl lg:text-[1.75rem] dark:text-slate-100 ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              AI &amp; Full Stack Developer
            </h2>
          </div>
        </div>

        {/* Description via React Bits BlurText */}
        <div
          className={`relative z-10 mt-4 max-w-sm transition-opacity duration-500 delay-300 motion-reduce:transition-none sm:max-w-md md:mt-4 md:max-w-xl ${
            entered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <BlurText
            text={HERO_DESCRIPTION}
            delay={35}
            animateBy="words"
            direction="bottom"
            stepDuration={0.28}
            blur={6}
            trigger="load"
            className="justify-center text-center text-sm leading-relaxed text-slate-600 sm:text-base md:text-lg dark:text-slate-300"
          />
        </div>

        {/* CTA Buttons wrapped in React Bits Magnet */}
        <div
          className={`relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 transition-all duration-500 delay-[420ms] ease-out motion-reduce:transition-none sm:gap-4 md:mt-8 ${
            entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(79,70,229,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-8px_rgba(79,70,229,0.58)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:px-6 md:py-3.5"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </Magnet>

          <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="group inline-flex items-center gap-2 rounded-xl border border-sky-200/90 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/70 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:px-6 md:py-3.5 dark:border-cyan-400/25 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-cyan-400/55 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4 text-blue-600 transition-transform duration-200 group-hover:scale-110 dark:text-cyan-400" />
              <span>Contact Me</span>
            </a>
          </Magnet>
        </div>
      </div>

      {/* Bottom Scroll-Down Indicator */}
      <div
        className={`relative z-10 mt-4 flex justify-center transition-all duration-500 delay-500 ease-out motion-reduce:transition-none md:mt-8 ${
          entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-slate-500 transition hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-400 dark:hover:text-cyan-300"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em]">
            SCROLL
          </span>
          <span className="flex h-7 w-7 animate-bounce items-center justify-center rounded-full border border-sky-200/80 bg-white/85 shadow-sm transition group-hover:border-blue-400/60 motion-reduce:animate-none dark:border-cyan-400/25 dark:bg-white/[0.06]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
