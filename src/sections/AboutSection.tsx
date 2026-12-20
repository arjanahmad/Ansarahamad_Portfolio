import { GraduationCap } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { aboutData, personalDetailsData, profileData } from '../data/portfolio';

export function AboutSection() {
  const { fieldBank } = profileData.images;

  return (
    <SectionStage
      id="about"
      ariaLabelledBy="about-heading"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative, Dedicated MBA Showcase & 6 Focus Pillars */}
          <div className="min-w-0 lg:col-span-7">
            <div id="about-heading">
              <SectionHeader
                chapter="01"
                eyebrow={aboutData.eyebrow}
                title={aboutData.title}
              />
            </div>

            <Reveal delayMs={60}>
              <p className="mt-6 text-base leading-relaxed text-[var(--text-primary)] sm:text-[1.0625rem]">
                {aboutData.lead}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {aboutData.supporting}
              </p>
            </Reveal>

            {/* Dedicated Editorial MBA Qualification Presentation */}
            <Reveal delayMs={110}>
              <InteractiveCard className="mt-7 overflow-hidden rounded-2xl border border-[var(--accent-primary)]/35 bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif-editorial text-sm italic tracking-wide text-[var(--accent-primary)]">
                        Postgraduate Management Qualification
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-extrabold uppercase tracking-[0.04em] text-[var(--text-primary)] sm:text-xl">
                        {profileData.mbaHighlight.degree} — {profileData.mbaHighlight.specialization}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {profileData.mbaHighlight.institutionDetail}
                      </p>
                    </div>
                  </div>

                  <span className="self-start rounded-md border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] px-3 py-1 font-display text-xs font-bold tracking-wider text-[var(--accent-primary)]">
                    {profileData.mbaHighlight.period}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--border-subtle)] pt-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
                  {profileData.positioning.map((pillar, idx) => (
                    <span key={pillar} className="inline-flex items-center gap-3">
                      <span className="text-[var(--text-secondary)]">{pillar}</span>
                      {idx < profileData.positioning.length - 1 ? (
                        <span aria-hidden="true" className="text-[var(--accent-primary)]">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            </Reveal>

            {/* 6 Editorial Corporate Focus Areas */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutData.corporateFocusAreas.map((area, index) => (
                <Reveal key={area.index} delayMs={index * 55}>
                  <InteractiveCard
                    as="article"
                    className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {area.title}
                      </h3>
                      <span className="font-serif-editorial text-sm font-semibold italic text-[var(--accent-primary)]">
                        {area.index}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {area.detail}
                    </p>
                  </InteractiveCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Executive Dossier & Field Leadership Portrait */}
          <aside className="min-w-0 lg:col-span-5">
            <Reveal variant="image" delayMs={100}>
              <InteractiveCard className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                      Field &amp; Branch Presence
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                      {profileData.fullName}
                    </h3>
                  </div>
                  <span className="rounded-md border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-secondary)]">
                    Active Role
                  </span>
                </div>

                <figure className="group mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]">
                  <div className="aspect-[4/4.3] w-full overflow-hidden">
                    <picture>
                      <source srcSet={fieldBank.avif} type="image/avif" />
                      <source srcSet={fieldBank.webp} type="image/webp" />
                      <img
                        src={fieldBank.fallback}
                        alt={fieldBank.alt}
                        width={fieldBank.width}
                        height={fieldBank.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </picture>
                  </div>
                  <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                    On-ground banking leadership — {profileData.organization}
                  </figcaption>
                </figure>

                <dl className="mt-6 space-y-3.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Designation</dt>
                    <dd className="text-right font-semibold text-[var(--text-primary)]">
                      {profileData.designation}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Institution</dt>
                    <dd className="text-right font-semibold text-[var(--text-primary)]">
                      {profileData.organization}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Vertical</dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      {profileData.division}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Education</dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      MBA (ISAB) · B.Sc. Ag.
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Languages</dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      {personalDetailsData.languages.map((l) => l.name).join(', ')}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Field Mobility</dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      Travel &amp; Relocation
                    </dd>
                  </div>
                </dl>
              </InteractiveCard>
            </Reveal>
          </aside>
        </div>
      </div>
    </SectionStage>
  );
}
