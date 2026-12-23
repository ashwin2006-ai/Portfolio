import { useMemo, useState } from 'react';
import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siEclipseide,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKubernetes,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siSpringboot,
  siTailwindcss,
} from 'simple-icons';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import LogoLoop from '../reactbits/LogoLoop';
import MagicBento from '../reactbits/MagicBento';

const VSCODE_PATH =
  'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z';

const TECH_LOGOS = {
  Java: {
    lightColor: '#EA580C',
    darkColor: '#FB923C',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path d="M17 8h1.5a2.5 2.5 0 0 1 0 5H17" />
        <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
        <path d="M3 20.5h15" />
        <path d="M8.5 3.5c0 1.2-1 1.6-1 2.7" />
        <path d="M12.5 2.5c0 1.3-1 1.8-1 3" />
      </svg>
    ),
  },
  Python: {
    path: siPython.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
  },
  C: {
    path: siC.path,
    lightColor: '#1D4ED8',
    darkColor: '#60A5FA',
  },
  'C++': {
    path: siCplusplus.path,
    lightColor: '#00599C',
    darkColor: '#60A5FA',
  },
  JavaScript: {
    path: siJavascript.path,
    lightColor: '#CA8A04',
    darkColor: '#F7DF1E',
  },
  HTML: {
    path: siHtml5.path,
    lightColor: '#E34F26',
    darkColor: '#F97316',
  },
  CSS: {
    path: siCss.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
  },
  React: {
    path: siReact.path,
    lightColor: '#0891B2',
    darkColor: '#61DAFB',
  },
  'Next.js': {
    path: siNextdotjs.path,
    lightColor: '#0F172A',
    darkColor: '#F8FAFC',
  },
  'Tailwind CSS': {
    path: siTailwindcss.path,
    lightColor: '#0284C7',
    darkColor: '#38BDF8',
  },
  'Spring Boot': {
    path: siSpringboot.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
  },
  'Node.js': {
    path: siNodedotjs.path,
    lightColor: '#16A34A',
    darkColor: '#5FA04E',
  },
  Express: {
    path: siExpress.path,
    lightColor: '#0F172A',
    darkColor: '#F8FAFC',
  },
  MySQL: {
    path: siMysql.path,
    lightColor: '#0284C7',
    darkColor: '#38BDF8',
    wideScale: true,
  },
  MongoDB: {
    path: siMongodb.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
  },
  NoSQL: {
    lightColor: '#0D9488',
    darkColor: '#2DD4BF',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
        <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
        <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
      </svg>
    ),
  },
  DSA: {
    lightColor: '#4F46E5',
    darkColor: '#818CF8',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <circle cx="18" cy="18" r="2.2" />
        <path d="M10.7 6.8 7.3 16M13.3 6.8 16.7 16M8.2 18h7.6" />
      </svg>
    ),
  },
  OOP: {
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </svg>
    ),
  },
  DBMS: {
    lightColor: '#0891B2',
    darkColor: '#22D3EE',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="2.5" />
        <path d="M4 10h16M10 10v10" />
      </svg>
    ),
  },
  'Operating Systems': {
    lightColor: '#6366F1',
    darkColor: '#A5B4FC',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5" />
      </svg>
    ),
  },
  'Computer Networks': {
    lightColor: '#7C3AED',
    darkColor: '#C4B5FD',
    strokeSvg: (color) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5a13 13 0 0 1 0 17M12 3.5a13 13 0 0 0 0 17" />
      </svg>
    ),
  },
  Git: {
    path: siGit.path,
    lightColor: '#DC2626',
    darkColor: '#F87171',
  },
  GitHub: {
    path: siGithub.path,
    lightColor: '#181717',
    darkColor: '#F8FAFC',
  },
  'VS Code': {
    path: VSCODE_PATH,
    lightColor: '#007ACC',
    darkColor: '#38BDF8',
  },
  Eclipse: {
    path: siEclipseide.path,
    lightColor: '#4F46E5',
    darkColor: '#A78BFA',
  },
  Docker: {
    path: siDocker.path,
    lightColor: '#2563EB',
    darkColor: '#38BDF8',
  },
  Kubernetes: {
    path: siKubernetes.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
  },
};

const ACCENT_STYLES = {
  blue: {
    badgeClass:
      'border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300',
    accentLine: 'from-blue-600 via-cyan-500 to-sky-400',
  },
  cyan: {
    badgeClass:
      'border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300',
    accentLine: 'from-cyan-600 via-sky-500 to-blue-500',
  },
  purple: {
    badgeClass:
      'border-violet-500/20 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300',
    accentLine: 'from-violet-600 via-purple-500 to-blue-500',
  },
  emerald: {
    badgeClass:
      'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300',
    accentLine: 'from-emerald-600 via-teal-500 to-cyan-500',
  },
  indigo: {
    badgeClass:
      'border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300',
    accentLine: 'from-indigo-600 via-blue-500 to-cyan-400',
  },
};

function TechLogo({ name, isDark, className = 'h-4 w-4' }) {
  const entry = TECH_LOGOS[name];
  if (!entry) return null;
  const color = isDark ? entry.darkColor : entry.lightColor;

  if (entry.strokeSvg) {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center ${className}`}>
        {entry.strokeSvg(color)}
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill={color}
      className={`shrink-0 ${entry.wideScale ? 'scale-[1.35]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <path d={entry.path} />
    </svg>
  );
}

const LOOP_TECH_NAMES = SKILL_CATEGORIES.filter(
  (category) => category.id !== 'cs-core'
).flatMap((category) => category.skills.map((skill) => skill.name));

export default function SkillsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleGroups = useMemo(() => {
    if (selectedCategory === 'all') {
      return SKILL_CATEGORIES;
    } else {
      return SKILL_CATEGORIES.filter((group) => group.id === selectedCategory);
    }
  }, [selectedCategory]);

  const bentoItems = useMemo(
    () =>
      visibleGroups.map((group) => {
        const index = String(
          SKILL_CATEGORIES.findIndex((cat) => cat.id === group.id) + 1
        ).padStart(2, '0');
        const accent = ACCENT_STYLES[group.accent] || ACCENT_STYLES.blue;
        const skillCols =
          group.id === 'cs-core'
            ? 'flex flex-wrap'
            : 'grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3';

        return {
          id: group.id,
          title: group.title,
          colSpan: selectedCategory === 'all' ? 3 : 1,
          rowSpan: 1,
          content: (
            <div className="flex h-full min-w-0 flex-col justify-start gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider uppercase ${accent.badgeClass}`}
                  >
                    <span>{index}</span>
                    <span>/</span>
                    <span className="truncate">{group.title}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                    {group.skills.length} skills
                  </span>
                </div>

                <div
                  className={`mt-2.5 h-0.5 w-12 rounded-full bg-gradient-to-r ${accent.accentLine}`}
                />

                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-ink-primary sm:text-xl">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                  {group.subtitle}
                </p>
              </div>

              <div className={`min-w-0 gap-2 ${skillCols}`}>
                {group.skills.map((skill) => (
                  <div
                    key={`${group.id}-${skill.name}`}
                    title={skill.detail}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 px-3 py-2 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-blue-500/40 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08]"
                  >
                    <TechLogo name={skill.name} isDark={isDark} className="h-4 w-4" />
                    <span className="truncate font-mono text-[12px]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ),
        };
      }),
    [visibleGroups, selectedCategory, isDark]
  );

  const loopLogos = useMemo(
    () =>
      LOOP_TECH_NAMES.map((name) => ({
        title: name,
        ariaLabel: name,
        hoverColor: isDark
          ? TECH_LOGOS[name]?.darkColor
          : TECH_LOGOS[name]?.lightColor,
        node: <TechLogo name={name} isDark={isDark} className="h-7 w-7" />,
      })),
    [isDark]
  );

  return (
    <section
      id="skills"
      className="flex w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-primary pb-14 pt-20 sm:pb-20 sm:pt-28 md:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md lg:max-w-sm xl:max-w-md">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              02 / Engineering Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-400">
                TECHNICAL SKILLS
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Technologies I use to turn ideas into powerful digital experiences.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 lg:shrink-0 lg:flex-nowrap"
            role="tablist"
            aria-label="Filter technical skill categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[44px] min-w-[44px] whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:min-h-[36px] ${
                selectedCategory === 'all'
                  ? 'btn-primary-gradient text-white shadow-sm'
                  : 'border border-hairline bg-card-glass text-ink-secondary hover:border-blue-500/35 hover:text-ink-primary'
              }`}
            >
            All
          </button>
          {SKILL_CATEGORIES.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === group.id}
              onClick={() => setSelectedCategory(group.id)}
              className={`min-h-[44px] min-w-[44px] whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:min-h-[36px] ${selectedCategory === group.id
                ? 'btn-primary-gradient text-white shadow-sm'
                : 'border border-hairline bg-card-glass text-ink-secondary hover:border-blue-500/35 hover:text-ink-primary'
                }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Layout — React Bits MagicBento */}
      <div className="mt-8">
        <MagicBento
          key={selectedCategory}
          items={bentoItems}
          columns={selectedCategory === 'all' ? 6 : 1}
          rowHeight={selectedCategory === 'all' ? 168 : 160}
          autoRows={true}
          gap={16}
          radius={22}
          theme={isDark ? 'dark' : 'light'}
          glowColor={isDark ? '#38bdf8' : '#2563eb'}
          textAutoHide={false}
          enableBorderGlow={true}
          enableSpotlight={true}
          spotlightRadius={340}
          enableStars={true}
          particleCount={14}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          intro={true}
        />
      </div>

      {/* Continuous Tech Stack Stream — React Bits LogoLoop */}
      <div className="mt-8 w-full min-w-0 overflow-hidden rounded-3xl border border-hairline bg-card-glass px-4 py-5 sm:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Core Technologies
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            Hover to pause · Drag to explore
          </span>
        </div>

        <LogoLoop
          logos={loopLogos}
          speed={56}
          direction="left"
          logoHeight={28}
          gap={44}
          pauseOnHover={true}
          scaleOnHover={true}
          fadeOut={true}
          fadeOutWidth={0.1}
          labels="below"
          muted={0}
          ariaLabel="Technologies and tools logo loop"
          className="text-ink-secondary"
        />
      </div>
    </div>
    </section >
  );
}
