import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GithubIcon } from '../components/ui/BrandIcons';
import ArchitectureDiagram from '../components/ui/ArchitectureDiagram';
import PageTransition from '../components/ui/PageTransition';
import ProjectThumbnail from '../components/ui/ProjectThumbnail';
import Reveal from '../components/ui/Reveal';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} — ${PERSONAL_INFO.name}`;
    } else {
      document.title = `Project Not Found — ${PERSONAL_INFO.name}`;
    }
    return () => {
      document.title = `${PERSONAL_INFO.name} — AI & Full Stack Developer`;
    };
  }, [project]);

  if (!project) {
    return (
      <PageTransition>
        <main id="main-content" tabIndex={-1} className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center focus:outline-none">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-500 dark:text-cyan-400">
            404 · Case Study Unavailable
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary">
            Project not found
          </h1>
          <p className="mt-3 text-sm text-ink-secondary">
            The requested project route does not match a published case study.
          </p>
          <Link
            to="/#projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </main>
      </PageTransition>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="relative overflow-hidden pb-24 pt-28 focus:outline-none sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-grid [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          {/* Breadcrumb & Back */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-card-glass px-3.5 py-2 text-xs font-semibold text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Projects
            </Link>

            <span className="font-mono text-xs text-ink-muted">
              Projects / {project.slug}
            </span>
          </div>

          {/* Header Card */}
          <Reveal className="mt-6">
            <div className="overflow-hidden rounded-3xl border border-hairline-strong bg-card-glass shadow-2xl">
              <ProjectThumbnail type={project.thumbnailType} variant="banner" />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-600 dark:text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {project.category}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
                      >
                        <GithubIcon className="h-4 w-4" />
                        View Repository
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface-primary px-4 py-2 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 sm:text-base">
                  {project.tagline}
                </p>

                <div className="mt-6 border-t border-hairline pt-6">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Project Overview
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {project.overview}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Problem Statement & Solution */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal delay={0.05}>
              <section className="h-full rounded-3xl bg-card-glass p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-rose-500/10 text-rose-500">
                    <Target className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink-primary">
                    Problem Statement
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {project.problemStatement}
                </p>
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section className="h-full rounded-3xl bg-card-glass p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-emerald-500/10 text-emerald-500">
                    <Lightbulb className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink-primary">
                    Solution
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {project.solution}
                </p>
              </section>
            </Reveal>
          </div>

          {/* Architecture Breakdown */}
          <Reveal delay={0.1}>
            <section className="mt-6 rounded-3xl bg-card-glass p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-blue-500/10 text-blue-500 dark:text-cyan-400">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-ink-primary">
                    System Architecture
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Layered engineering structure &amp; responsibilities
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <ArchitectureDiagram type={project.thumbnailType} />
              </div>

              {project.implementationDetails && (
                <p className="mt-5 rounded-2xl border border-hairline bg-surface-primary/70 p-4 text-sm leading-relaxed text-ink-secondary">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-primary">
                    Implementation:{' '}
                  </span>
                  {project.implementationDetails}
                </p>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.architecture.map((node, index) => (
                  <div
                    key={node.layer}
                    className="rounded-2xl border border-hairline bg-surface-primary/70 p-4"
                  >
                    <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-cyan-400">
                      0{index + 1} · {node.layer}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {node.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Key Features & Technologies */}
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <Reveal delay={0.12} className="md:col-span-7">
              <section className="h-full rounded-3xl bg-card-glass p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal delay={0.14} className="md:col-span-5">
              <section className="h-full rounded-3xl bg-card-glass p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  Technologies Used
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-hairline bg-surface-primary/75 px-3 py-1.5 font-mono text-xs font-medium text-ink-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {(!project.githubUrl || !project.liveUrl) && (
                  <div className="mt-5 space-y-1.5 border-t border-hairline pt-4 font-mono text-[11px] text-ink-muted">
                    {!project.githubUrl && (
                      <p>
                        Public repository link is not yet published for this
                        project.
                      </p>
                    )}
                    {!project.liveUrl && (
                      <p>
                        No public live deployment URL is configured for this
                        project.
                      </p>
                    )}
                  </div>
                )}
              </section>
            </Reveal>
          </div>

          {/* Next Project Navigation */}
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-hairline bg-card-glass p-5 sm:p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Next Case Study
                </p>
                <p className="mt-1 font-display text-lg font-bold text-ink-primary">
                  {nextProject.title}
                </p>
              </div>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-4 py-2.5 text-xs font-semibold text-white transition hover:-translate-y-0.5"
              >
                Explore Next
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </PageTransition>
  );
}
