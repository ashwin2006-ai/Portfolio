import { Briefcase, Trophy } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-primary pb-14 pt-20 sm:pb-20 sm:pt-28 md:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            04 / Experience &amp; Achievements
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Hackathons, teamwork, and practical engineering delivery.
          </h2>
        </Reveal>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-px before:bg-gradient-to-b before:from-blue-500/60 before:via-cyan-500/35 before:to-purple-500/20">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const Icon = item.id === 'exp-projects' ? Briefcase : Trophy;

            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="relative flex gap-4 sm:gap-6">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline-strong bg-surface-primary text-blue-600 shadow-sm dark:text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1 rounded-3xl bg-card-glass p-6 transition duration-300 hover:border-blue-500/35 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-hairline bg-blue-500/10 px-3 py-0.5 font-mono text-xs font-medium text-blue-600 dark:text-cyan-300">
                        {item.period}
                      </span>
                      <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-ink-primary sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
                      {item.organization} · {item.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
