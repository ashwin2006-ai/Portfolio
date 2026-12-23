import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="w-full max-w-full overflow-x-clip border-t border-hairline bg-surface-primary py-12">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline-strong bg-card-glass font-display text-xs font-bold text-ink-primary">
              {PERSONAL_INFO.monogram}
            </span>
            <span className="font-display text-base font-semibold text-ink-primary">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            {PERSONAL_INFO.identity}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-cyan-500" />
            {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={`/${link.href}`}
              className="transition hover:text-ink-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-card-glass text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-card-glass text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Send email"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-card-glass text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-start justify-between gap-2 border-t border-hairline px-4 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6">
        <p>© {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.</p>
        <p className="font-mono">Built with React &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
