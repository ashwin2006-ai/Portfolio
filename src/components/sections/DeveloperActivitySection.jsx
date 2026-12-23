import {
  Activity,
  AlertCircle,
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  RefreshCw,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon } from '../ui/BrandIcons';
import Reveal from '../ui/Reveal';

const CACHE_KEY = `gh_activity_${PERSONAL_INFO.githubUsername}`;
const CACHE_TTL_MS = 10 * 60 * 1000;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore sessionStorage restrictions
  }
}

function formatEventLabel(event) {
  const repo = event.repo?.name || PERSONAL_INFO.githubUsername;
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length;
      return count
        ? `Pushed ${count} commit${count > 1 ? 's' : ''} to ${repo}`
        : `Pushed commits to ${repo}`;
    }
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type || 'resource'} in ${repo}`;
    case 'PullRequestEvent':
      return `${event.payload?.action || 'Updated'} pull request in ${repo}`;
    case 'IssuesEvent':
      return `${event.payload?.action || 'Updated'} issue in ${repo}`;
    case 'WatchEvent':
      return `Starred ${repo}`;
    case 'ForkEvent':
      return `Forked ${repo}`;
    default:
      return `${event.type.replace('Event', '')} on ${repo}`;
  }
}

function formatShortDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function DeveloperActivitySection() {
  const username = PERSONAL_INFO.githubUsername;
  const [state, setState] = useState(() => {
    const cached = readCache();
    if (cached) {
      return {
        loading: false,
        error: null,
        profile: cached.profile,
        repos: cached.repos,
        events: cached.events,
      };
    }
    return {
      loading: true,
      error: null,
      profile: null,
      repos: [],
      events: [],
    };
  });

  const fetchFromGitHub = useCallback(
    async (signal) => {
      const headers = { Accept: 'application/vnd.github+json' };
      const [profileRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, { headers, signal }),
        fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
          { headers, signal }
        ),
        fetch(
          `https://api.github.com/users/${username}/events/public?per_page=5`,
          { headers, signal }
        ),
      ]);

      if (!profileRes.ok) {
        throw new Error(
          profileRes.status === 403
            ? 'GitHub public API rate limit reached. Open the GitHub profile directly below.'
            : `GitHub API returned status ${profileRes.status}.`
        );
      }

      const profile = await profileRes.json();
      const repos = reposRes.ok ? await reposRes.json() : [];
      const events = eventsRes.ok ? await eventsRes.json() : [];

      const payload = {
        profile,
        repos: Array.isArray(repos) ? repos : [],
        events: Array.isArray(events) ? events : [],
      };
      writeCache(payload);
      return payload;
    },
    [username]
  );

  const handleRefresh = async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await fetchFromGitHub();
      setState({ loading: false, error: null, ...payload });
    } catch (err) {
      setState({
        loading: false,
        error: err?.message || 'Unable to load live GitHub activity right now.',
        profile: null,
        repos: [],
        events: [],
      });
    }
  };

  useEffect(() => {
    if (readCache()) return undefined;
    const controller = new AbortController();

    fetchFromGitHub(controller.signal)
      .then((payload) => {
        setState({ loading: false, error: null, ...payload });
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setState({
          loading: false,
          error:
            err?.message || 'Unable to load live GitHub activity right now.',
          profile: null,
          repos: [],
          events: [],
        });
      });

    return () => controller.abort();
  }, [fetchFromGitHub]);

  const languageStats = useMemo(() => {
    const counts = new Map();
    state.repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });
    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [state.repos]);

  return (
    <section
      id="activity"
      className="flex w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-primary pb-14 pt-20 sm:pb-20 sm:pt-28 md:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                06 / GitHub Activity
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Live GitHub profile &amp; public repositories.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
                Fetched directly from the official GitHub REST API for{' '}
                <span className="font-mono font-semibold text-ink-primary">
                  @{username}
                </span>
                . Only verified public data returned by GitHub is displayed.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={state.loading}
                aria-label="Refresh GitHub activity"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-hairline bg-card-glass px-3.5 py-2 text-xs font-medium text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary disabled:opacity-50 sm:min-h-[38px]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${state.loading ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl btn-primary-gradient px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 sm:min-h-[38px]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Open GitHub
              </a>
            </div>
          </div>
        </Reveal>

        {/* Loading State */}
        {state.loading && (
          <div className="mt-10 grid gap-6 lg:grid-cols-12" aria-busy="true">
            <div className="h-56 animate-pulse rounded-3xl border border-hairline bg-card-glass lg:col-span-4" />
            <div className="h-56 animate-pulse rounded-3xl border border-hairline bg-card-glass lg:col-span-8" />
          </div>
        )}

        {/* Error / Rate-limit Honest Fallback */}
        {!state.loading && state.error && (
          <Reveal className="mt-10">
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-amber-500/25 bg-card-glass p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <h3 className="font-display text-base font-semibold text-ink-primary">
                    Live GitHub feed currently unavailable
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {state.error}
                  </p>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-hairline-strong bg-surface-primary px-4 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45"
              >
                <GithubIcon className="h-4 w-4" />
                github.com/{username}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        )}

        {/* Live Data State */}
        {!state.loading && !state.error && state.profile && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: GitHub Profile & Languages */}
            <div className="min-w-0 space-y-6 lg:col-span-4">
              <Reveal>
                <div className="rounded-3xl bg-card-glass p-6">
                  <div className="flex items-center gap-3.5">
                    {state.profile.avatar_url ? (
                      <img
                        src={state.profile.avatar_url}
                        alt={`${state.profile.login} GitHub avatar`}
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-14 rounded-2xl border border-hairline-strong object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline bg-blue-500/10">
                        <GithubIcon className="h-6 w-6 text-blue-500" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-bold text-ink-primary">
                        {state.profile.name || PERSONAL_INFO.name}
                      </h3>
                      <a
                        href={state.profile.html_url || PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-blue-600 hover:underline dark:text-cyan-400"
                      >
                        @{state.profile.login}
                      </a>
                    </div>
                  </div>

                  {state.profile.bio && (
                    <p className="mt-4 text-xs leading-relaxed text-ink-secondary">
                      {state.profile.bio}
                    </p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-hairline pt-4">
                    <div className="rounded-xl border border-hairline bg-surface-primary/65 p-3">
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        Public Repos
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-ink-primary">
                        {state.profile.public_repos ?? 0}
                      </p>
                    </div>
                    <div className="rounded-xl border border-hairline bg-surface-primary/65 p-3">
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        Followers
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-ink-primary">
                        {state.profile.followers ?? 0}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Programming Languages from Returned Repos */}
              <Reveal delay={0.05}>
                <div className="rounded-3xl bg-card-glass p-6">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-cyan-500" />
                    <h3 className="font-display text-base font-bold text-ink-primary">
                      Repository Languages
                    </h3>
                  </div>

                  {languageStats.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {languageStats.map((lang) => (
                        <div key={lang.name}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-medium text-ink-primary">
                              {lang.name}
                            </span>
                            <span className="font-mono text-ink-muted">
                              {lang.count} repo{lang.count > 1 ? 's' : ''} ({lang.percent}%)
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-primary">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
                              style={{ width: `${lang.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-ink-muted">
                      No primary language metadata returned across public
                      repositories.
                    </p>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Right Column: Repositories + Public Activity */}
            <div className="min-w-0 space-y-6 lg:col-span-8">
              <Reveal delay={0.06}>
                <div className="rounded-3xl bg-card-glass p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-blue-500" />
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        Public Repositories
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      Recently updated
                    </span>
                  </div>

                  {state.repos.length > 0 ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {state.repos.map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface-primary/65 p-4 transition hover:-translate-y-0.5 hover:border-blue-500/40"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="truncate font-mono text-xs font-semibold text-ink-primary group-hover:text-blue-500 dark:group-hover:text-cyan-400">
                                {repo.name}
                              </h4>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                            </div>
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                              {repo.description || 'Public GitHub repository'}
                            </p>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-hairline pt-2.5 font-mono text-[11px] text-ink-muted">
                            {repo.language && (
                              <span className="text-cyan-600 dark:text-cyan-400">
                                {repo.language}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {repo.stargazers_count ?? 0}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitBranch className="h-3 w-3" />
                              {repo.forks_count ?? 0}
                            </span>
                            <span className="ml-auto">
                              {formatShortDate(repo.updated_at)}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-ink-secondary">
                      No public repositories are currently listed on{' '}
                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline"
                      >
                        github.com/{username}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </Reveal>

              {/* Recent Public Events */}
              <Reveal delay={0.09}>
                <div className="rounded-3xl bg-card-glass p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-purple-500" />
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        Recent Public Activity
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      GitHub Public Events API
                    </span>
                  </div>

                  {state.events.length > 0 ? (
                    <ul className="mt-4 space-y-2.5">
                      {state.events.map((event) => (
                        <li
                          key={event.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface-primary/60 px-3.5 py-2.5 text-xs"
                        >
                          <span className="flex items-center gap-2 text-ink-primary">
                            <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                            <span>{formatEventLabel(event)}</span>
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {formatShortDate(event.created_at)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-xs text-ink-muted">
                      No recent public events in the last 90-day GitHub public
                      event window.
                    </p>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
