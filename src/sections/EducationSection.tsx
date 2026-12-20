import { GraduationCap, MapPin } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { educationList } from '../data/portfolio';

export function EducationSection() {
  return (
    <SectionStage
      id="education"
      ariaLabelledBy="education-heading"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="education-heading">
          <SectionHeader
            chapter="05"
            eyebrow="Academic Background"
            title="Education"
            description="Postgraduate agribusiness management and agricultural science qualifications forming the analytical foundation for rural banking."
          />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {educationList.map((edu, index) => (
            <Reveal key={edu.id} delayMs={index * 65}>
              <InteractiveCard
                as="article"
                className={`group flex h-full flex-col justify-between rounded-2xl border bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] ${
                  edu.featured
                    ? 'border-[var(--accent-primary)]/45 ring-1 ring-[var(--accent-primary)]/15'
                    : 'border-[var(--border-subtle)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                        <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      {edu.featured ? (
                        <span className="rounded-md border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                          Postgraduate MBA
                        </span>
                      ) : null}
                    </div>
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        edu.periodVerified
                          ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                          : 'bg-[var(--accent-secondary-soft)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                </div>

                {edu.location ? (
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      {edu.location}
                    </span>
                    <span className="font-serif-editorial text-sm font-semibold italic text-[var(--accent-primary)]">
                      0{index + 1}
                    </span>
                  </div>
                ) : null}
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionStage>
  );
}
