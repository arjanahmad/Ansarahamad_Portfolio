import { ArrowDownRight, Download, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { profileData } from '../data/portfolio';

export function HeroSection() {
  const { heroBlazer } = profileData.images;
  const { auBank } = profileData.logos;

  return (
    <section
      id="home"
      aria-label="Executive Introduction"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Identity & Positioning */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-[var(--text-secondary)] sm:gap-2.5 sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>Executive Portfolio</span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <span className="text-[var(--accent-primary)]">Banking &amp; Microfinance</span>
              </div>

              {/* Commanding Personal Brand Lockup */}
              <div className="mt-6">
                <h1 className="font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.04]">
                  {profileData.wordmark}
                </h1>

                {/* Subtle Dual-Tone Editorial Underline & Role Framing */}
                <div className="mt-3.5 flex flex-wrap items-center gap-3.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-[3px] w-16 rounded-full bg-[var(--accent-primary)]" />
                    <span className="h-[3px] w-7 rounded-full bg-[var(--accent-secondary)]" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] sm:text-[13px]">
                    {profileData.designation} · {profileData.organization}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <p className="mt-6 font-display text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-[1.65rem]">
                {profileData.heroHeadline}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.035rem]">
                {profileData.heroIntro}
              </p>
            </Reveal>

            {/* Primary CTAs */}
            <Reveal delayMs={130}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={profileData.resume.url}
                  download={profileData.resume.fileName}
                  className="interactive-btn group inline-flex items-center gap-2.5 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-on-primary)] shadow-sm hover:bg-[var(--accent-primary-hover)]"
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#experience"
                  className="interactive-btn group inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <span>Explore My Experience</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>

            {/* Dual Corporate Identity & MBA Qualification Highlight */}
            <Reveal delayMs={180}>
              <div className="mt-9 grid gap-3.5 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-2">
                {/* Official AU Small Finance Bank Identity Card */}
                <div className="interactive-card flex items-start gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <div className="mt-0.5 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[#42265e] p-1">
                    <picture>
                      <source srcSet={auBank.webp} type="image/webp" />
                      <img
                        src={auBank.png}
                        alt={auBank.alt}
                        width={auBank.width}
                        height={auBank.height}
                        className="h-8 w-auto object-contain"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--text-muted)]">
                      AU Small Finance Bank
                    </p>
                    <p className="mt-0.5 font-display text-[13px] font-bold leading-snug text-[var(--text-primary)]">
                      {profileData.designation}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                      {profileData.division} · {profileData.currentPeriod}
                    </p>
                  </div>
                </div>

                {/* MBA Qualification Highlight Card */}
                <div className="interactive-card flex items-start gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-secondary)]/30 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--accent-secondary)]">
                      {profileData.mbaHighlight.degree} · {profileData.mbaHighlight.period}
                    </p>
                    <p className="mt-0.5 font-display text-[13px] font-bold leading-snug text-[var(--text-primary)]">
                      {profileData.mbaHighlight.specialization}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                      Imperial School of Agri Business
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Art-Directed Editorial Blazer Portrait */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal delayMs={100}>
              <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-[410px]">
                {/* Architectural offset frame */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3.5 -right-3.5 top-3.5 left-3.5 rounded-2xl border border-[var(--accent-secondary)]/35 bg-[var(--bg-secondary)]"
                />

                <figure className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 shadow-[var(--shadow-elevated)] sm:p-4">
                  {/* Editorial Arch Portrait Container (eliminates outer circle black edges naturally) */}
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <picture>
                      <source srcSet={heroBlazer.avif} type="image/avif" />
                      <source srcSet={heroBlazer.webp} type="image/webp" />
                      <img
                        src={heroBlazer.fallback}
                        alt={heroBlazer.alt}
                        width={heroBlazer.width}
                        height={heroBlazer.height}
                        fetchPriority="high"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </picture>
                  </div>

                  <figcaption className="mt-3.5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold tracking-wide text-[var(--text-primary)]">
                        {profileData.fullName}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {profileData.designation} · {profileData.organization}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-2.5 py-1 text-[11px] font-bold tracking-wider text-[var(--accent-secondary)]">
                      MBA
                    </span>
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
