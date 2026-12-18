import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import Antigravity from '../reactbits/Antigravity';
import BlurText from '../reactbits/BlurText';
import GradientText from '../reactbits/GradientText';
import Magnet from '../reactbits/Magnet';
import TextPressure from '../reactbits/TextPressure';

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-surface-primary pb-8 pt-20 sm:pb-10 sm:pt-24"
    >
      {/* Stage 0: React Bits Antigravity interactive WebGL particle background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Antigravity
          count={920}
          magnetRadius={10}
          ringRadius={7}
          waveSpeed={0.42}
          waveAmplitude={0.95}
          particleSize={0.85}
          lerpSpeed={0.055}
          rotationSpeed={0.04}
          colors={
            isDark
              ? ['#3b82f6', '#06b6d4', '#8b5cf6', '#60a5fa']
              : ['#2563eb', '#06b6d4', '#7c3aed', '#3b82f6']
          }
          colorMode="conic"
          autoAnimate={true}
          interactive={true}
          clickBurst={true}
          intro={true}
          lightMode={!isDark}
          ambient={isDark ? 0.34 : 0.42}
          opacity={isDark ? 0.85 : 0.72}
          particleShape="capsule"
          particleVariance={0.9}
          fieldStrength={10}
        />
      </div>

      {/* Subtle readability scrim preserving crisp contrast over particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.62)_54%,rgba(255,255,255,0.18)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(5,7,14,0.86)_0%,rgba(5,7,14,0.58)_54%,rgba(5,7,14,0.2)_100%)]"
      />

      <div aria-hidden="true" className="h-4 sm:h-6" />

      {/* Centered Hero Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <div className="flex flex-col items-center">
          {/* Stage 1: Availability Indicator */}
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-card-glass px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-all duration-500 ease-out motion-reduce:transition-none ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          {/* Stage 2: ASHWIN — BlurText letter reveal handing off to GradientText highlight */}
          <h1 className="mt-6 grid place-items-center text-center font-display text-6xl font-black leading-none tracking-[0.08em] sm:mt-8 sm:text-7xl md:text-8xl">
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
                color={isDark ? '#60a5fa' : '#2563eb'}
                onAnimationComplete={() => setNameSettled(true)}
                className="justify-center font-display text-6xl font-black leading-none tracking-[0.08em] sm:text-7xl md:text-8xl"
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
                    ? ['#60a5fa', '#22d3ee', '#a78bfa', '#38bdf8']
                    : ['#1d4ed8', '#2563eb', '#0891b2', '#6366f1']
                }
                animationSpeed={7}
                variant="linear"
                followPointer={true}
                glow={isDark ? 0.28 : 0.12}
                className="leading-none"
              >
                ASHWIN
              </GradientText>
            </span>
          </h1>

          {/* Stage 3: Role — Interactive React Bits TextPressure typography */}
          <div
            className={`mt-4 w-full max-w-xl transition-all duration-500 delay-300 ease-out motion-reduce:transition-none sm:mt-5 ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            <TextPressure
              as="h2"
              text="AI & Full Stack Developer"
              flex={false}
              alpha={false}
              stroke={false}
              width={false}
              weight={false}
              italic={false}
              scale={false}
              idle="none"
              clickRipple={true}
              textColor={isDark ? '#cbd5e1' : '#334155'}
              pressureColor={isDark ? '#38bdf8' : '#2563eb'}
              className="text-lg! sm:text-xl! md:text-2xl! normal-case! tracking-[0.04em]!"
              minFontSize={16}
            />
          </div>

          {/* Stage 4: Introduction — React Bits BlurText */}
          <div
            className={`mt-5 max-w-2xl transition-opacity duration-500 delay-[380ms] motion-reduce:transition-none ${
              entered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <BlurText
              text={PERSONAL_INFO.heroSummary}
              delay={35}
              animateBy="words"
              direction="bottom"
              stepDuration={0.28}
              blur={6}
              trigger="load"
              className="justify-center text-center text-base leading-relaxed text-ink-secondary sm:text-lg"
            />
          </div>

          {/* Stage 5: Two Primary CTA Buttons with React Bits Magnet */}
          <div
            className={`mt-9 flex flex-wrap items-center justify-center gap-4 transition-all duration-500 delay-[460ms] ease-out motion-reduce:transition-none ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(37,99,235,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnet>

            <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="group inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-card-glass px-6 py-3.5 text-sm font-semibold text-ink-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:border-cyan-400/45 dark:hover:text-cyan-400"
              >
                <Mail className="h-4 w-4 text-blue-600 transition-transform duration-200 group-hover:scale-110 dark:text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </Magnet>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        className={`relative z-10 mt-8 flex justify-center transition-all duration-500 delay-[560ms] ease-out motion-reduce:transition-none ${
          entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-ink-muted transition hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-cyan-400"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em]">
            SCROLL
          </span>
          <span className="flex h-7 w-7 animate-bounce items-center justify-center rounded-full border border-hairline bg-card-glass transition group-hover:border-blue-500/40 motion-reduce:animate-none">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
