import { MapPin, ShieldCheck, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

// Detects a user-supplied portrait in src/assets/profile.{jpg,jpeg,png,webp} at build time
// so there are zero runtime 404 requests when no photo has been added yet.
const profileAssetModules = import.meta.glob(
  '../../assets/profile.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' }
);
const resolvedProfilePhoto = Object.values(profileAssetModules)[0] || null;

export default function ProfilePortrait() {
  return (
    <div className="group relative mx-auto w-full max-w-sm">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-500/25 via-cyan-500/15 to-purple-500/25 blur-2xl transition duration-500 group-hover:opacity-90"
      />

      <div className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-card-glass p-5 shadow-2xl transition duration-300 group-hover:-translate-y-1 group-hover:border-blue-500/40">
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
              engineer.profile
            </span>
          </div>
          <span className="rounded-full border border-hairline bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-500 dark:text-cyan-300">
            2023–2027
          </span>
        </div>

        {/* Portrait frame */}
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-hairline-strong bg-gradient-to-br from-slate-900 via-[#0a1226] to-[#111936] shadow-inner">
          {resolvedProfilePhoto ? (
            <img
              src={resolvedProfilePhoto}
              alt="Ashwin C – Professional Profile Photo"
              width={792}
              height={1024}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[50%_18%]"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-grid opacity-55"
              />
              {/* Subtle geometric vector backdrop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <circle
                  cx="120"
                  cy="108"
                  r="76"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="120"
                  cy="108"
                  r="96"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-gradient-to-br from-blue-500/25 via-cyan-500/15 to-purple-500/25 shadow-xl">
                <span className="font-display text-3xl font-bold tracking-tight text-white">
                  {PERSONAL_INFO.monogram}
                </span>
              </div>
              <p className="relative mt-4 font-display text-lg font-semibold text-white">
                {PERSONAL_INFO.name}
              </p>
              <p className="relative mt-1 font-mono text-xs text-cyan-300">
                Computer Science Engineer
              </p>
              <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
                <Terminal className="h-3 w-3 text-cyan-400" />
                <span>Full Stack · Microservices · AI</span>
              </div>
            </div>
          )}
        </div>

        {/* Verified Profile Specs */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl border border-hairline bg-surface-secondary/70 p-2.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Academic
            </p>
            <p className="mt-0.5 font-semibold text-ink-primary">
              CGPA {PERSONAL_INFO.education.cgpa}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-surface-secondary/70 p-2.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Base
            </p>
            <p className="mt-0.5 flex items-center gap-1 font-semibold text-ink-primary">
              <MapPin className="h-3 w-3 text-cyan-500" />
              Puducherry
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-hairline bg-surface-secondary/50 px-3 py-2 text-[11px] text-ink-secondary">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            SIH 2025 National Finalist
          </span>
          <span className="font-mono text-ink-muted">SVCET</span>
        </div>
      </div>
    </div>
  );
}
