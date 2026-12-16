import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/portfolioData';
import { GithubIcon } from '../ui/BrandIcons';
import ProjectModal from '../ui/ProjectModal';
import ProjectThumbnail from '../ui/ProjectThumbnail';
import Reveal from '../ui/Reveal';

const FILTERS = ['All', 'AI & Automation', 'AI & Security', 'Backend & Systems'];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

  return (
    <section
      id="projects"
      className="flex min-h-[100svh] flex-col justify-center border-t border-hairline bg-surface-secondary pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                03 / Featured Projects
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Systems engineered for AI, security, and backend scale.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project filter">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                    activeFilter === filter
                      ? 'btn-primary-gradient text-white'
                      : 'border border-hairline bg-card-glass text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card-glass transition duration-300 hover:-translate-y-1 hover:border-blue-500/40">
                <Link
                  to={`/projects/${project.slug}`}
                  className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-label={`View details for ${project.title}`}
                >
                  <ProjectThumbnail type={project.thumbnailType} />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-300">
                      <Layers className="h-3 w-3" />
                      {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink-muted transition hover:text-blue-600 dark:hover:text-cyan-400"
                    >
                      Quick View
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="mt-3 block focus:outline-none"
                  >
                    <h3 className="font-display text-lg font-bold text-ink-primary transition group-hover:text-blue-600 dark:group-hover:text-cyan-400">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>

                  {/* Problem & Solution */}
                  <div className="mt-4 space-y-2 rounded-2xl border border-hairline bg-surface-primary/70 p-3.5 text-xs">
                    <p className="text-ink-secondary">
                      <span className="font-mono font-semibold text-ink-primary">
                        Problem:{' '}
                      </span>
                      {project.problemStatement}
                    </p>
                    <p className="text-ink-secondary">
                      <span className="font-mono font-semibold text-blue-600 dark:text-cyan-400">
                        Solution:{' '}
                      </span>
                      {project.solution}
                    </p>
                  </div>

                  {/* Main Features */}
                  <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-xs text-ink-secondary">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-cyan-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-hairline bg-surface-primary/80 px-2.5 py-1 font-mono text-[11px] text-ink-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-hairline pt-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-hairline-strong bg-surface-primary px-3.5 py-2 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-cyan-400"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}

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
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl btn-primary-gradient px-3.5 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
