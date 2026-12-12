import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';

  return (
    <div className={alignment}>
      <Reveal>
        <div
          className={`mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)] ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1.5px] w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[2.2rem] lg:leading-[1.18]">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delayMs={70}>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
