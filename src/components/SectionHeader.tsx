import { motion } from 'framer-motion';
import { Reveal, SplitText } from './MotionPrimitives';

interface SectionHeaderProps {
  chapter?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  chapter,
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
          {chapter ? (
            <span className="font-serif-editorial text-sm italic tracking-normal text-[var(--text-muted)]">
              {chapter}
            </span>
          ) : null}
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1.5px] w-6 origin-left bg-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      </Reveal>

      <SplitText
        as="h2"
        text={title}
        mode="words"
        staggerSec={0.04}
        delaySec={0.04}
        className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.16]"
      />

      {description ? (
        <Reveal delayMs={90}>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
