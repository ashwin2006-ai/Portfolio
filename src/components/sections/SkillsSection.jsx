import { useMemo, useState } from 'react';
import {
  siCss,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons';
import { useTheme } from '../../hooks/useTheme';
import LogoLoop from '../reactbits/LogoLoop';
import MagicBento from '../reactbits/MagicBento';

const VSCODE_PATH =
  'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z';

const TECH_LOGOS = {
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
  JavaScript: {
    path: siJavascript.path,
    lightColor: '#CA8A04',
    darkColor: '#F7DF1E',
  },
  TypeScript: {
    path: siTypescript.path,
    lightColor: '#2563EB',
    darkColor: '#3B82F6',
  },
  React: {
    path: siReact.path,
    lightColor: '#0891B2',
    darkColor: '#61DAFB',
  },
  'Tailwind CSS': {
    path: siTailwindcss.path,
    lightColor: '#0284C7',
    darkColor: '#38BDF8',
  },
  'Node.js': {
    path: siNodedotjs.path,
    lightColor: '#16A34A',
    darkColor: '#5FA04E',
  },
  'Express.js': {
    path: siExpress.path,
    lightColor: '#0F172A',
    darkColor: '#F8FAFC',
  },
  Python: {
    path: siPython.path,
    lightColor: '#2563EB',
    darkColor: '#60A5FA',
  },
  MongoDB: {
    path: siMongodb.path,
    lightColor: '#16A34A',
    darkColor: '#4ADE80',
  },
  MySQL: {
    path: siMysql.path,
    lightColor: '#0369A1',
    darkColor: '#38BDF8',
  },
  Firebase: {
    path: siFirebase.path,
    lightColor: '#EA580C',
    darkColor: '#FB923C',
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
  Vercel: {
    path: siVercel.path,
    lightColor: '#0F172A',
    darkColor: '#FFFFFF',
  },
  'Machine Learning': {
    lightColor: '#2563EB',
    darkColor: '#38BDF8',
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
        <circle cx="5" cy="6" r="2.2" />
        <circle cx="5" cy="18" r="2.2" />
        <circle cx="12" cy="12" r="2.4" />
        <circle cx="19" cy="6" r="2.2" />
        <circle cx="19" cy="18" r="2.2" />
        <path d="M6.9 7.3 10.1 10.3M6.9 16.7 10.1 13.7M13.9 10.3 17.1 7.3M13.9 13.7 17.1 16.7" />
      </svg>
    ),
  },
  'Generative AI': {
    lightColor: '#7C3AED',
    darkColor: '#A78BFA',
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
        <path d="M12 2.5 14.3 9.2 21 11.5 14.3 13.8 12 20.5 9.7 13.8 3 11.5 9.7 9.2Z" />
        <path d="M18.5 3.5v3M20 5h-3M5.5 17.5v2.5M6.75 18.75h-2.5" />
      </svg>
    ),
  },
  LLMs: {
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
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M8.5 9.5h7M8.5 12.5h4.5M8.5 15.5h7" />
        <circle cx="16.5" cy="12.5" r="1" fill={color} />
      </svg>
    ),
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
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d={entry.path} />
    </svg>
  );
}

const SKILL_GROUPS = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    subtitle: 'Responsive interfaces, modern UI architecture & interactive state',
    colSpan: 3,
    skillCols: 'grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3',
    badgeClass:
      'border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300',
    accentLine: 'from-blue-600 via-cyan-500 to-sky-400',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent workflows, model reasoning & applied GenAI systems',
    colSpan: 3,
    skillCols: 'grid-cols-1 min-[420px]:grid-cols-2',
    badgeClass:
      'border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300',
    accentLine: 'from-indigo-600 via-blue-500 to-cyan-400',
    skills: ['Python', 'Machine Learning', 'Generative AI', 'LLMs'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    subtitle: 'REST APIs, server logic & scalable application services',
    colSpan: 2,
    skillCols: 'grid-cols-1 min-[420px]:grid-cols-2',
    badgeClass:
      'border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300',
    accentLine: 'from-cyan-600 via-sky-500 to-blue-500',
    skills: ['Node.js', 'Express.js', 'Python'],
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    subtitle: 'Relational schemas, document models & cloud sync',
    colSpan: 2,
    skillCols: 'grid-cols-1 min-[420px]:grid-cols-2',
    badgeClass:
      'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300',
    accentLine: 'from-emerald-600 via-teal-500 to-cyan-500',
    skills: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & Platforms',
    subtitle: 'Version control, collaborative workflows & cloud deployment',
    colSpan: 2,
    skillCols: 'grid-cols-1 min-[420px]:grid-cols-2',
    badgeClass:
      'border-violet-500/20 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300',
    accentLine: 'from-violet-600 via-purple-500 to-blue-500',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];

const LOOP_TECH_NAMES = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'Python',
  'MongoDB',
  'MySQL',
  'Firebase',
  'Git',
  'GitHub',
  'VS Code',
  'Vercel',
];

export default function SkillsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleGroups = useMemo(
    () =>
      selectedCategory === 'all'
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((group) => group.id === selectedCategory),
    [selectedCategory]
  );

  const bentoItems = useMemo(
    () =>
      visibleGroups.map((group) => ({
        id: group.id,
        title: group.title,
        colSpan: selectedCategory === 'all' ? group.colSpan : 1,
        rowSpan: 1,
        content: (
          <div className="flex h-full min-w-0 flex-col justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider uppercase ${group.badgeClass}`}
                >
                  <span>{group.index}</span>
                  <span>/</span>
                  <span className="truncate">{group.title}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                  {group.skills.length} skills
                </span>
              </div>

              <div
                className={`mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r ${group.accentLine}`}
              />

              <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-ink-primary sm:text-xl">
                {group.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                {group.subtitle}
              </p>
            </div>

            <div className={`grid min-w-0 gap-2 ${group.skillCols}`}>
              {group.skills.map((skillName) => (
                <div
                  key={`${group.id}-${skillName}`}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 px-3 py-2 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-blue-500/40 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08]"
                >
                  <TechLogo name={skillName} isDark={isDark} className="h-4 w-4" />
                  <span className="truncate font-mono text-[12px]">{skillName}</span>
                </div>
              ))}
            </div>
          </div>
        ),
      })),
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
      className="flex min-h-[100svh] w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-primary pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              02 / Engineering Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-400">
                TECHNICAL SKILLS
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Technologies I use to turn ideas into powerful digital experiences.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter technical skill categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'btn-primary-gradient text-white shadow-sm'
                  : 'border border-hairline bg-card-glass text-ink-secondary hover:border-blue-500/35 hover:text-ink-primary'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === group.id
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
        <div className="mt-10">
          <MagicBento
            key={selectedCategory}
            items={bentoItems}
            columns={selectedCategory === 'all' ? 6 : 1}
            rowHeight={280}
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
        <div className="mt-10 w-full min-w-0 overflow-hidden rounded-3xl border border-hairline bg-card-glass px-4 py-5 sm:px-6">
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
    </section>
  );
}
