import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import ScrollStack, { ScrollStackItem } from '../reactbits/ScrollStack';
import SpotlightCard from '../reactbits/SpotlightCard';
import TiltedCard from '../reactbits/TiltedCard';
import { GithubIcon } from '../ui/BrandIcons';
import ProjectModal from '../ui/ProjectModal';
import ProjectThumbnail from '../ui/ProjectThumbnail';

const FILTERS = ['All', 'AI & Automation', 'AI & Security', 'Backend & Systems'];

const ACCENT_MAP = {
  purple: {
    spotlightLight: '#7c3aed',
    spotlightDark: '#a78bfa',
    badge:
      'border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-purple-400/25 dark:bg-purple-400/10 dark:text-purple-300',
    dot: 'bg-purple-600 dark:bg-purple-400',
  },
  cyan: {
    spotlightLight: '#0891b2',
    spotlightDark: '#22d3ee',
    badge:
      'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300',
    dot: 'bg-cyan-600 dark:bg-cyan-400',
  },
  blue: {
    spotlightLight: '#2563eb',
    spotlightDark: '#38bdf8',
    badge:
      'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300',
    dot: 'bg-blue-600 dark:bg-blue-400',
  },
};

export default function ProjectsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

  return (
    <section
      id="projects"
      className="w-full max-w-full overflow-x-clip border-t border-hairline bg-surface-secondary pb-14 pt-20 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              03 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-400">
                FEATURED PROJECTS
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              A selection of projects where creativity meets technology.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[44px] min-w-[44px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:min-h-[36px] ${
                  activeFilter === filter
                    ? 'btn-primary-gradient text-white shadow-sm'
                    : 'border border-hairline bg-card-glass text-ink-secondary hover:border-blue-500/35 hover:text-ink-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Stacked Interactive Cards — React Bits ScrollStack + SpotlightCard + TiltedCard */}
        <div className="mt-10">
          <ScrollStack
            key={activeFilter}
            useWindowScroll={true}
            smoothScroll={false}
            itemDistance={64}
            itemStackDistance={22}
            stackPosition="96px"
            itemScale={0.035}
            baseScale={0.9}
            dimAmount={0.12}
            holdDistance={64}
            className="[&>div]:!px-0"
          >
            {filteredProjects.map((project, index) => {
              const accent = ACCENT_MAP[project.accentColor] || ACCENT_MAP.blue;
              const spotlightColor = isDark
                ? accent.spotlightDark
                : accent.spotlightLight;

              return (
                <ScrollStackItem
                  key={project.id}
                  itemClassName="!h-auto !p-0 !bg-transparent"
                  style={{ background: 'transparent', boxShadow: 'none' }}
                >
                  <SpotlightCard
                    theme={isDark ? 'dark' : 'light'}
                    spotlightColor={spotlightColor}
                    intensity={isDark ? 0.22 : 0.16}
                    spotlightSize={320}
                    borderGlow={0.75}
                    className="!rounded-[28px] !p-5 sm:!p-7"
                    style={{
                      '--spotlight-card-surface': isDark ? '#0d1324' : '#ffffff',
                    }}
                  >
                    <article className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                      {/* Interactive 3D Preview — React Bits TiltedCard */}
                      <div className="min-w-0 lg:col-span-5">
                        <TiltedCard
                          containerHeight="216px"
                          containerWidth="100%"
                          imageHeight="216px"
                          imageWidth="100%"
                          scaleOnHover={1.03}
                          rotateAmplitude={9}
                          showTooltip={true}
                          captionText={`Open ${project.title}`}
                          radius={18}
                          glare={0.35}
                          glareColor={isDark ? '#38bdf8' : '#ffffff'}
                          shadow={0.35}
                          onClick={() => navigate(`/projects/${project.slug}`)}
                          className="w-full"
                        >
                          <div className="h-full w-full [&>div]:!h-full [&>div]:!border-b-0">
                            <ProjectThumbnail type={project.thumbnailType} />
                          </div>
                        </TiltedCard>
                      </div>

                      {/* Project Summary, Technologies & Functional Links */}
                      <div className="flex min-w-0 flex-col lg:col-span-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-ink-muted">
                              0{index + 1}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                            >
                              <Layers className="h-3 w-3" />
                              {project.category}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="-my-2 -mr-2 inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 font-mono text-xs font-medium text-ink-muted transition hover:text-blue-600 sm:min-h-[36px] dark:hover:text-cyan-400"
                          >
                            Quick View
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <Link
                          to={`/projects/${project.slug}`}
                          className="group mt-3 block focus:outline-none"
                        >
                          <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary transition group-hover:text-blue-600 sm:text-2xl dark:group-hover:text-cyan-400">
                            {project.title}
                          </h3>
                        </Link>

                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                          {project.description}
                        </p>

                        {/* Compact Highlights */}
                        <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                          {project.highlights.slice(0, 4).map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs text-ink-secondary"
                            >
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Technologies Used */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-hairline bg-surface-secondary/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink-primary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Project Action Links */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-hairline pt-4">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-hairline-strong bg-surface-primary px-3.5 py-2 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45 sm:min-h-[38px] hover:text-blue-600 dark:hover:text-cyan-400"
                            >
                              <GithubIcon className="h-3.5 w-3.5" />
                              View Repository
                            </a>
                          ) : !project.liveUrl ? (
                            <span className="font-mono text-[11px] text-ink-muted">
                              Repository pending · Hackathon prototype
                            </span>
                          ) : null}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-hairline-strong bg-surface-primary px-3.5 py-2 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          )}

                          <Link
                            to={`/projects/${project.slug}`}
                            className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-xl btn-primary-gradient px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 sm:min-h-[38px]"
                          >
                            View Details
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </ScrollStackItem>
              );
            })}
          </ScrollStack>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
