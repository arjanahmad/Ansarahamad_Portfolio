import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, GraduationCap } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { HeroStarfield } from '../components/CinematicBackground';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SplitText } from '../components/MotionPrimitives';
import { profileData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';

interface HeroSectionProps {
  theme: ThemeMode;
  onNavigateSection?: () => void;
}

export function HeroSection({ theme, onNavigateSection }: HeroSectionProps) {
  const { heroBlazer } = profileData.images;
  const { auBank } = profileData.logos;
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Executive Introduction"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      {/* Animated architectural grid */}
      <div
        aria-hidden="true"
        className="bg-animated-grid pointer-events-none absolute inset-0 opacity-30 dark:opacity-25"
      />

      {/* Interactive starfield & constellation canvas */}
      <HeroStarfield theme={theme} />

      {/* Subtle bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-9 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Signature Identity Lockup */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] backdrop-blur-xs sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.16em]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{profileData.signatureTitle}</span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <span className="text-[var(--accent-primary)]">Independent Portfolio</span>
              </div>
            </Reveal>

            {/* Centerpiece Brand Typography with Character Reveal */}
            <div className="mt-6">
              <Reveal delayMs={40}>
                <p className="font-serif-editorial text-base italic tracking-wide text-[var(--accent-primary)] sm:text-lg">
                  Executive Leadership &amp; Regional Operations
                </p>
              </Reveal>

              <SplitText
                as="h1"
                text={profileData.wordmark}
                mode="chars"
                staggerSec={0.032}
                delaySec={0.08}
                className="mt-1.5 font-display text-[2.4rem] font-extrabold uppercase tracking-[0.055em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.02]"
              />

              {/* Animated Dual-Tone Editorial Rule */}
              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex origin-left items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[2.5px] w-20 rounded-full bg-[var(--accent-primary)]" />
                  <span className="h-[2.5px] w-8 rounded-full bg-[var(--accent-secondary)]" />
                </motion.div>
                <Reveal delayMs={180}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] sm:text-[13px]">
                    {profileData.designation} · {profileData.organization}
                  </p>
                </Reveal>
              </div>

              <Reveal delayMs={210}>
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-secondary)] sm:text-[13px]">
                  {profileData.qualificationShort}
                </p>
              </Reveal>
            </div>

            <div className="mt-6">
              <SplitText
                as="h2"
                text={profileData.heroHeadline}
                mode="words"
                staggerSec={0.045}
                delaySec={0.22}
                className="font-display text-2xl font-bold leading-[1.2] tracking-tight text-[var(--text-primary)] sm:text-[1.75rem] lg:text-[2rem]"
              />

              <Reveal delayMs={260}>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]">
                  {profileData.heroIntro}
                </p>
              </Reveal>
            </div>

            {/* Primary & Secondary Travelling-Border CTAs */}
            <Reveal delayMs={310}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ActionButton
                  as="a"
                  variant="primary"
                  href="#experience"
                  onClick={onNavigateSection}
                >
                  <span>Explore My Experience</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </ActionButton>

                <ActionButton
                  as="a"
                  variant="secondary"
                  href={profileData.resume.url}
                  download={profileData.resume.fileName}
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </ActionButton>
              </div>
            </Reveal>

            {/* Corporate Banking & MBA Identity Cards */}
            <Reveal delayMs={360}>
              <div className="mt-9 grid gap-3.5 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-2">
                <InteractiveCard className="flex items-start gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/92 p-4 shadow-[var(--shadow-card)] backdrop-blur-xs">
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
                </InteractiveCard>

                <InteractiveCard className="flex items-start gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/92 p-4 shadow-[var(--shadow-card)] backdrop-blur-xs">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--accent-primary)]">
                      {profileData.mbaHighlight.degree} · {profileData.mbaHighlight.period}
                    </p>
                    <p className="mt-0.5 font-display text-[13px] font-bold leading-snug text-[var(--text-primary)]">
                      {profileData.mbaHighlight.specialization}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                      {profileData.mbaHighlight.institution}
                    </p>
                  </div>
                </InteractiveCard>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Grey-Blazer Portrait with Subtle Scroll Parallax */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div style={{ y: portraitParallaxY }}>
              <Reveal variant="image" delayMs={140}>
                <div className="group relative mx-auto max-w-sm lg:ml-auto lg:max-w-[420px]">
                  {/* Animated champagne offset architectural frame */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3.5 -right-3.5 top-3.5 left-3.5 rounded-2xl border border-[var(--accent-primary)]/40 bg-[var(--bg-secondary)] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
                  />

                  {/* Animated champagne corner brackets */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2 -top-2 z-20 h-5 w-5 border-l-2 border-t-2 border-[var(--accent-primary)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -right-2 z-20 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />

                  <figure className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 shadow-[var(--shadow-elevated)] sm:p-4">
                    {/* Editorial Arch Portrait Container */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]">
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
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </picture>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-xl ring-1 ring-inset ring-white/10"
                      />
                    </div>

                    {/* Compact Professional Information Panel */}
                    <figcaption className="mt-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold tracking-wide text-[var(--text-primary)]">
                            {profileData.fullName}
                          </p>
                          <p className="truncate text-xs text-[var(--text-secondary)]">
                            {profileData.designation} · {profileData.organization}
                          </p>
                        </div>
                        <span className="shrink-0 rounded border border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--accent-primary)]">
                          MBA
                        </span>
                      </div>

                      <div className="mt-2.5 grid grid-cols-2 gap-3 text-[11px]">
                        <div>
                          <p className="uppercase tracking-[0.12em] text-[var(--text-muted)]">
                            Division
                          </p>
                          <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                            {profileData.division}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="uppercase tracking-[0.12em] text-[var(--text-muted)]">
                            Mobility
                          </p>
                          <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                            Field &amp; Relocation
                          </p>
                        </div>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </Reveal>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
