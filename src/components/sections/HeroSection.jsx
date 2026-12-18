import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  siCss,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPython,
  siReact,
} from 'simple-icons';
import { useTheme } from '../../hooks/useTheme';
import Antigravity from '../reactbits/Antigravity';
import BlurText from '../reactbits/BlurText';
import GradientText from '../reactbits/GradientText';
import Magnet from '../reactbits/Magnet';

const HERO_DESCRIPTION =
  'Building intelligent applications and beautiful digital experiences through AI and full-stack development.';

function OrbitalLogo({ icon, label, lightColor, darkColor, isDark }) {
  return (
    <div
      title={label}
      aria-label={label}
      className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 shadow-[0_10px_28px_-8px_rgba(109,40,217,0.22),0_2px_8px_-2px_rgba(37,99,235,0.12)] backdrop-blur-md transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12 dark:border-purple-400/25 dark:bg-[#0f172a]/85 dark:shadow-[0_10px_28px_-8px_rgba(139,92,246,0.32)]"
    >
      <svg
        viewBox="0 0 24 24"
        fill={isDark ? darkColor : lightColor}
        className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    </div>
  );
}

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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#faf8ff] via-[#ffffff] to-[#f4f1ff] pb-8 pt-20 dark:from-[#070814] dark:via-[#05070e] dark:to-[#0c0a1d] sm:pb-10 sm:pt-24"
    >
      {/* Subtle White & Soft Lavender Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_45%,rgba(196,181,253,0.28)_0%,rgba(221,214,254,0.18)_34%,rgba(219,234,254,0.14)_60%,transparent_80%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(124,58,237,0.18)_0%,rgba(37,99,235,0.1)_42%,transparent_75%)]"
      />

      {/* React Bits Antigravity Subtle Interactive Lavender & Blue Particles */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <Antigravity
          count={420}
          magnetRadius={9}
          ringRadius={6}
          waveSpeed={0.32}
          waveAmplitude={0.85}
          particleSize={0.7}
          lerpSpeed={0.05}
          rotationSpeed={0.03}
          colors={
            isDark
              ? ['#a78bfa', '#60a5fa', '#818cf8', '#c4b5fd']
              : ['#8b5cf6', '#6366f1', '#3b82f6', '#a78bfa']
          }
          colorMode="conic"
          autoAnimate={true}
          interactive={true}
          clickBurst={true}
          intro={true}
          lightMode={!isDark}
          ambient={isDark ? 0.28 : 0.34}
          opacity={isDark ? 0.65 : 0.5}
          particleShape="capsule"
          particleVariance={0.8}
          fieldStrength={8}
        />
      </div>

      {/* Concentric Orbital Rings & Floating Technology Logos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden"
      >
        <div className="relative flex h-[1340px] w-[1340px] shrink-0 items-center justify-center">
          {/* Ring 1: Inner Soft Ring */}
          <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-purple-300/35 sm:h-[420px] sm:w-[420px] lg:h-[500px] lg:w-[500px] dark:border-purple-400/15">
            <span className="absolute left-[14.6%] top-[14.6%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/60" />
            <span className="absolute left-[85.4%] top-[85.4%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/60" />
          </div>

          {/* Ring 2: React & Python Orbit */}
          <div className="pointer-events-none absolute h-[430px] w-[430px] rounded-full border border-purple-300/40 sm:h-[580px] sm:w-[580px] lg:h-[680px] lg:w-[680px] md:animate-hero-orbit-reverse dark:border-purple-400/20">
            <span className="absolute left-[50%] top-[0%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/70" />
            <span className="absolute left-[50%] top-[100%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/70" />

            <div className="pointer-events-auto absolute left-[11.7%] top-[17.9%] -translate-x-1/2 -translate-y-1/2">
              <div className="animate-hero-float md:animate-none">
                <div className="md:animate-hero-orbit-reverse-counter">
                  <OrbitalLogo
                    icon={siReact}
                    label="React"
                    lightColor="#0891B2"
                    darkColor="#61DAFB"
                    isDark={isDark}
                  />
                </div>
              </div>
            </div>

            <div className="pointer-events-auto absolute left-[88.3%] top-[82.1%] -translate-x-1/2 -translate-y-1/2">
              <div className="animate-hero-float md:animate-none">
                <div className="md:animate-hero-orbit-reverse-counter">
                  <OrbitalLogo
                    icon={siPython}
                    label="Python"
                    lightColor="#2563EB"
                    darkColor="#60A5FA"
                    isDark={isDark}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ring 3: JavaScript & Node.js Orbit */}
          <div className="pointer-events-none absolute h-[540px] w-[540px] rounded-full border border-indigo-300/35 sm:h-[700px] sm:w-[700px] lg:h-[840px] lg:w-[840px] md:animate-hero-orbit-slow dark:border-indigo-400/18">
            <span className="absolute left-[22%] top-[8.6%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/65" />
            <span className="absolute left-[78%] top-[91.4%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/60" />

            <div className="pointer-events-auto absolute left-[91%] top-[21.3%] hidden -translate-x-1/2 -translate-y-1/2 sm:block">
              <div className="md:animate-hero-orbit-slow-counter">
                <OrbitalLogo
                  icon={siJavascript}
                  label="JavaScript"
                  lightColor="#CA8A04"
                  darkColor="#F7DF1E"
                  isDark={isDark}
                />
              </div>
            </div>

            <div className="pointer-events-auto absolute left-[9%] top-[78.7%] hidden -translate-x-1/2 -translate-y-1/2 sm:block">
              <div className="md:animate-hero-orbit-slow-counter">
                <OrbitalLogo
                  icon={siNodedotjs}
                  label="Node.js"
                  lightColor="#16A34A"
                  darkColor="#4ADE80"
                  isDark={isDark}
                />
              </div>
            </div>
          </div>

          {/* Ring 4: HTML5 & CSS3 Orbit */}
          <div className="pointer-events-none absolute h-[640px] w-[640px] rounded-full border border-purple-200/45 sm:h-[820px] sm:w-[820px] lg:h-[1000px] lg:w-[1000px] md:animate-hero-orbit-reverse dark:border-purple-400/14">
            <div className="pointer-events-auto absolute left-[0.2%] top-[54.4%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="md:animate-hero-orbit-reverse-counter">
                <OrbitalLogo
                  icon={siHtml5}
                  label="HTML5"
                  lightColor="#E34F26"
                  darkColor="#F97316"
                  isDark={isDark}
                />
              </div>
            </div>

            <div className="pointer-events-auto absolute left-[99.8%] top-[45.6%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="md:animate-hero-orbit-reverse-counter">
                <OrbitalLogo
                  icon={siCss}
                  label="CSS3"
                  lightColor="#2563EB"
                  darkColor="#60A5FA"
                  isDark={isDark}
                />
              </div>
            </div>
          </div>

          {/* Ring 5: Outer Atmospheric Ring & GitHub Orbit */}
          <div className="pointer-events-none absolute h-[760px] w-[760px] rounded-full border border-dashed border-purple-300/35 sm:h-[940px] sm:w-[940px] lg:h-[1080px] lg:w-[1080px] xl:h-[1180px] xl:w-[1180px] md:animate-hero-orbit-slow dark:border-indigo-400/15">
            <span className="absolute left-[26.5%] top-[94.1%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/55" />

            <div className="pointer-events-auto absolute left-[94.1%] top-[26.5%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="md:animate-hero-orbit-slow-counter">
                <OrbitalLogo
                  icon={siGithub}
                  label="GitHub"
                  lightColor="#181717"
                  darkColor="#F8FAFC"
                  isDark={isDark}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Central Readability Halo keeping foreground text clean and unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.9)_0%,rgba(250,248,255,0.72)_26%,transparent_54%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(5,7,14,0.88)_0%,rgba(7,8,20,0.68)_26%,transparent_54%)]"
      />

      <div aria-hidden="true" className="h-4 sm:h-6" />

      {/* Centered Hero Introduction */}
      <div className="relative z-10 mx-auto w-full max-w-2xl px-4 text-center sm:px-6">
        <div className="flex flex-col items-center">
          {/* Small Introduction */}
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/80 px-4 py-1.5 backdrop-blur-md transition-all duration-500 ease-out motion-reduce:transition-none dark:border-purple-400/25 dark:bg-white/[0.05] ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-purple-700 dark:text-purple-300">
              HELLO, I&apos;M
            </span>
          </div>

          {/* Main Name Heading: BlurText entrance + GradientText highlight */}
          <h1 className="mt-5 grid place-items-center text-center font-display text-6xl font-black leading-none tracking-[0.08em] sm:mt-6 sm:text-7xl md:text-8xl">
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
                color={isDark ? '#a78bfa' : '#6d28d9'}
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
                    ? ['#c084fc', '#818cf8', '#60a5fa', '#a78bfa']
                    : ['#7c3aed', '#4f46e5', '#2563eb', '#9333ea']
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
            className={`mt-4 font-display text-xl font-bold tracking-tight text-slate-800 transition-all duration-500 delay-200 ease-out motion-reduce:transition-none sm:text-2xl md:text-[1.75rem] dark:text-slate-100 ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            AI &amp; Full Stack Developer
          </h2>

          {/* Description via React Bits BlurText */}
          <div
            className={`mt-4 max-w-xl transition-opacity duration-500 delay-300 motion-reduce:transition-none ${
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
            className={`mt-8 flex flex-wrap items-center justify-center gap-3.5 transition-all duration-500 delay-[420ms] ease-out motion-reduce:transition-none sm:gap-4 ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(109,40,217,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-8px_rgba(79,70,229,0.58)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnet>

            <Magnet padding={44} magnetStrength={3.5} scale={1.03}>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="group inline-flex items-center gap-2 rounded-xl border border-purple-200/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/70 hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-purple-400/25 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-purple-400/60 dark:hover:text-purple-300"
              >
                <Mail className="h-4 w-4 text-violet-600 transition-transform duration-200 group-hover:scale-110 dark:text-purple-400" />
                <span>Contact Me</span>
              </a>
            </Magnet>
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Down Indicator */}
      <div
        className={`relative z-10 mt-8 flex justify-center transition-all duration-500 delay-500 ease-out motion-reduce:transition-none ${
          entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-slate-500 transition hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-400 dark:hover:text-purple-300"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em]">
            SCROLL
          </span>
          <span className="flex h-7 w-7 animate-bounce items-center justify-center rounded-full border border-purple-200/80 bg-white/85 shadow-sm transition group-hover:border-violet-400/60 motion-reduce:animate-none dark:border-purple-400/25 dark:bg-white/[0.06]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
