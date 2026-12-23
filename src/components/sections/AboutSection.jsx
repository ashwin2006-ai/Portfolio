import { Cpu, GraduationCap, Layers, Shield, Trophy } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';

const ICON_MAP = {
  'cs-foundation': GraduationCap,
  'fullstack-microservices': Layers,
  'ai-security': Shield,
  'hackathons-problem-solving': Trophy,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="flex w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-secondary pb-14 pt-20 sm:pb-20 sm:pt-28 md:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                01 / About Me
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Focused on scalable backends, full-stack systems, and applied AI.
              </h2>
            </div>
            <p className="font-mono text-xs leading-relaxed text-ink-muted md:shrink-0 md:text-right">
              <span>{PERSONAL_INFO.education.degree}</span>
              <span className="hidden md:inline"><br /></span>
              <span className="md:hidden"> · </span>
              <span className="whitespace-nowrap">{PERSONAL_INFO.education.period}</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Concise Intro Card */}
          <Reveal delay={0.05} className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-card-glass p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                <p>
                  I am{' '}
                  <span className="font-semibold text-ink-primary">
                    {PERSONAL_INFO.name}
                  </span>
                  , a B.Tech Computer Science and Engineering student at{' '}
                  <span className="font-medium text-ink-primary">
                    {PERSONAL_INFO.education.institution}
                  </span>{' '}
                  ({PERSONAL_INFO.education.period}, CGPA {PERSONAL_INFO.education.cgpa}).
                </p>
                <p>
                  I enjoy building practical software across backend
                  engineering, full-stack web applications, and AI systems—from
                  multi-service Spring Boot microservices to real-time AI
                  security and automation platforms.
                </p>
                <p>
                  As a Smart India Hackathon 2025 Finalist and 24-hour AI
                  hackathon builder, I focus on translating complex requirements
                  into clean, reliable, and scalable architectures.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-hairline pt-5">
                <div>
                  <p className="font-mono text-[11px] uppercase text-ink-muted">
                    CGPA
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-ink-primary">
                    {PERSONAL_INFO.education.cgpa}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-ink-muted">
                    SIH 2025
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-blue-600 dark:text-cyan-400">
                    Finalist
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-ink-muted">
                    Degree
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-ink-primary">
                    B.Tech CSE
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4 Structured Pillars */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.id] || Cpu;
              return (
                <Reveal key={item.id} delay={0.07 + idx * 0.04} className="min-w-0">
                  <div className="group h-full rounded-3xl bg-card-glass p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/35">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
