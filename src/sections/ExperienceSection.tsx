import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AlertCircle, Calendar, MapPin } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { experienceList } from '../data/portfolio';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLOListElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.82', 'end 0.48'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <SectionStage
      id="experience"
      ariaLabelledBy="experience-heading"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeader
            chapter="02"
            eyebrow="Career Journey"
            title="Professional Experience"
            description="Current regional banking leadership at AU Small Finance Bank preceded by hands-on agricultural sales and rural demand-generation internships."
          />
        </div>

        <ol ref={timelineRef} className="relative mt-12 space-y-8">
          {/* Base timeline rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 w-px bg-[var(--border-subtle)] sm:left-[15px]"
          />
          {/* Scroll-linked animated champagne progression line */}
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-3 left-[11px] top-3 w-[2px] origin-top rounded-full bg-[var(--accent-primary)] sm:left-[14.5px]"
          />

          {experienceList.map((item, index) => (
            <Reveal key={item.id} as="li" delayMs={index * 70} className="relative pl-9 sm:pl-12">
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-7 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:h-8 sm:w-8 ${
                  item.isCurrent
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm'
                    : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.isCurrent
                      ? 'bg-[var(--accent-on-primary)]'
                      : 'bg-[var(--accent-secondary)]'
                  }`}
                />
              </span>

              <InteractiveCard
                as="article"
                className={`overflow-hidden rounded-2xl border bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] ${
                  item.isCurrent
                    ? 'border-[var(--accent-primary)]/45 ring-1 ring-[var(--accent-primary)]/15'
                    : 'border-[var(--border-subtle)]'
                }`}
              >
                {/* Prominent Corporate Identity Panel for Current AU Small Finance Bank Role */}
                {item.isCurrent ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-3.5 sm:px-7">
                    <div className="flex items-center gap-3.5">
                      {item.logo ? (
                        <div className="shrink-0 overflow-hidden rounded border border-[var(--border-subtle)] bg-[#42265e] p-1">
                          <img
                            src={item.logo.src}
                            alt={item.logo.alt}
                            loading="lazy"
                            className="h-7 w-auto object-contain"
                          />
                        </div>
                      ) : null}
                      <div>
                        <p className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--text-primary)]">
                          AU SMALL FINANCE BANK
                        </p>
                        <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                          Current Executive Leadership Position
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      Active Tenure
                    </span>
                  </div>
                ) : null}

                <div className="p-6 sm:p-7">
                  <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      {!item.isCurrent && item.logo ? (
                        <div
                          className={`mt-0.5 flex h-12 w-24 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 ${
                            item.logo.lightFrame ? 'bg-white' : 'bg-[var(--bg-secondary)]'
                          }`}
                        >
                          <img
                            src={item.logo.src}
                            alt={item.logo.alt}
                            loading="lazy"
                            className="max-h-8 w-auto object-contain"
                          />
                        </div>
                      ) : null}

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                            {item.role}
                          </h3>
                          {!item.isCurrent ? (
                            <span className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                              Earlier Exposure
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {item.organization}
                            {item.division ? ` — ${item.division}` : ''}
                          </span>

                          {item.location ? (
                            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                              <MapPin
                                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                              {item.location}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9375rem]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.isProvisional && item.verificationNote ? (
                    <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{item.verificationNote}</span>
                    </div>
                  ) : null}
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </SectionStage>
  );
}
