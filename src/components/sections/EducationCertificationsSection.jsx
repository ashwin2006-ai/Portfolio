import { Award, BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, PERSONAL_INFO } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';

export default function EducationCertificationsSection() {
  return (
    <section
      id="certifications"
      className="flex w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-secondary pb-14 pt-20 sm:pb-20 sm:pt-28 md:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            05 / Education &amp; Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Academic foundation and technical credentials.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <Reveal delay={0.05} className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-card-glass p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-hairline bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-ink-muted">
                      {PERSONAL_INFO.education.period}
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      Education
                    </h3>
                  </div>
                </div>

                <h4 className="mt-6 font-display text-xl font-bold text-ink-primary">
                  {PERSONAL_INFO.education.degree}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {PERSONAL_INFO.education.institution}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between rounded-2xl border border-hairline bg-surface-primary/75 p-4">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Cumulative GPA
                </span>
                <span className="font-display text-xl font-bold text-blue-600 dark:text-cyan-400">
                  {PERSONAL_INFO.education.cgpa}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Certifications Cards */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-card-glass p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-hairline bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      Certifications
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Completed technical programs and specializations
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-2xl border border-hairline bg-surface-primary/75 p-4 transition hover:border-blue-500/35 sm:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-cyan-400" />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-base font-semibold text-ink-primary">
                              {cert.title}
                            </h4>
                            <span className="font-mono text-xs text-blue-600 dark:text-cyan-400">
                              {cert.issuer}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                            {cert.focus}
                          </p>
                          {cert.verificationUrl && (
                            <a
                              href={cert.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-600 hover:underline dark:text-cyan-400"
                            >
                              Verify Credential
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
