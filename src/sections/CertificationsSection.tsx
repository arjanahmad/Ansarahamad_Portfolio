import { Award, ExternalLink, Globe2, Sparkles } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { certificationList, personalDetailsData } from '../data/portfolio';

export function CertificationsSection() {
  return (
    <SectionStage
      id="certifications"
      ariaLabelledBy="certifications-heading"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="certifications-heading">
          <SectionHeader
            chapter="06"
            eyebrow="Continuous Development"
            title="Certifications & Personal Profile"
            description="Verified training programs alongside communication languages and personal disciplines outside work."
          />
        </div>

        {/* Certifications */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {certificationList.map((cert, index) => (
            <Reveal key={cert.id} delayMs={index * 70}>
              <InteractiveCard
                as="article"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-primary)] opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                      <Award
                        className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3"
                        aria-hidden="true"
                      />
                      <span>Certificate</span>
                    </span>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-muted)]">
                  <span>Verified CV credential</span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-medium text-[var(--text-secondary)]">
                      Completed via {cert.issuer}
                    </span>
                  )}
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>

        {/* Languages & Personal Interests */}
        <div className="mt-8 grid gap-5 md:grid-cols-12">
          <Reveal delayMs={60} className="min-w-0 md:col-span-5">
            <InteractiveCard className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-4.5 w-4.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Languages
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {personalDetailsData.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3"
                  >
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {lang.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{lang.note}</p>
                  </div>
                ))}
              </div>
            </InteractiveCard>
          </Reveal>

          <Reveal delayMs={120} className="min-w-0 md:col-span-7">
            <InteractiveCard className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4.5 w-4.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Personal Interests
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {personalDetailsData.interests.map((interest) => (
                  <div
                    key={interest.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                  >
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {interest.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {interest.context}
                    </p>
                  </div>
                ))}
              </div>
            </InteractiveCard>
          </Reveal>
        </div>
      </div>
    </SectionStage>
  );
}
