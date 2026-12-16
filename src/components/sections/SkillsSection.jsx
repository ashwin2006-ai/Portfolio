import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  'cs-core': Cpu,
  tools: Wrench,
};

const ACCENT_STYLES = {
  blue: 'from-blue-500/15 to-blue-600/5 text-blue-600 dark:text-blue-400 border-blue-500/20',
  cyan: 'from-cyan-500/15 to-cyan-600/5 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  purple:
    'from-purple-500/15 to-purple-600/5 text-purple-600 dark:text-purple-400 border-purple-500/20',
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="flex min-h-[100svh] flex-col justify-center border-t border-hairline bg-surface-primary pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                02 / Technical Skills
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Verified stack across systems, web, and AI.
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory === 'all'
                    ? 'btn-primary-gradient text-white'
                    : 'border border-hairline bg-card-glass text-ink-secondary hover:text-ink-primary'
                }`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category.id
                      ? 'btn-primary-gradient text-white'
                      : 'border border-hairline bg-card-glass text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const accentClass = ACCENT_STYLES[category.accent] || ACCENT_STYLES.blue;

            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-3xl bg-card-glass p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/35">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${accentClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {category.skills.length} tools
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={`${category.id}-${skill.name}`}
                        className="group/item flex flex-col rounded-xl border border-hairline bg-surface-primary/60 px-3 py-2 transition hover:border-blue-500/40"
                      >
                        <span className="font-mono text-xs font-semibold text-ink-primary">
                          {skill.name}
                        </span>
                        <span className="text-[11px] text-ink-muted">
                          {skill.detail}
                        </span>
                      </div>
                    ))}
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
