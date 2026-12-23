import { ArrowLeft, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 pt-24 focus:outline-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-grid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
        />
        <div className="relative max-w-lg rounded-3xl bg-card-glass p-8 text-center shadow-2xl sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-hairline-strong bg-blue-500/10 text-blue-500 dark:text-cyan-400">
            <Terminal className="h-5 w-5" />
          </div>
          <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-blue-600 dark:text-cyan-400">
            Error 404 · Route Not Found
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
            This endpoint doesn&apos;t exist.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            The page you requested could not be resolved. Return to the main
            portfolio to explore Ashwin C&apos;s projects, technical skills, and
            experience.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
