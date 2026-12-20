import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

const SIGNATURE_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'default' | 'image' | 'left' | 'right';
  as?: 'div' | 'article' | 'li' | 'aside';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'default',
  as: Component = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: false, amount: 0.05 });

  const MotionTag = motion[Component];

  const hidden =
    variant === 'image'
      ? { opacity: 0, y: 20, scale: 0.96 }
      : variant === 'left'
        ? { opacity: 0, x: -20 }
        : variant === 'right'
          ? { opacity: 0, x: 20 }
          : { opacity: 0, y: 18 };

  const visible =
    variant === 'image'
      ? { opacity: 1, y: 0, scale: 1 }
      : variant === 'left' || variant === 'right'
        ? { opacity: 1, x: 0 }
        : { opacity: 1, y: 0 };

  return (
    <MotionTag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      initial={hidden}
      animate={isInView ? visible : hidden}
      transition={{
        duration: variant === 'image' ? 0.58 : 0.46,
        delay: isInView ? delayMs / 1000 : 0,
        ease: SIGNATURE_EASE,
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

interface SplitTextProps {
  text: string;
  mode?: 'chars' | 'words';
  className?: string;
  charClassName?: string;
  staggerSec?: number;
  delaySec?: number;
  as?: 'h1' | 'h2' | 'p' | 'span';
}

export function SplitText({
  text,
  mode = 'words',
  className = '',
  charClassName = '',
  staggerSec = 0.028,
  delaySec = 0.04,
  as = 'span',
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  // Observe the unclipped outer heading wrapper so transformed inner spans always trigger reliably
  const isInView = useInView(containerRef, { once: false, amount: 0.08 });

  const Wrapper = as;

  if (mode === 'chars') {
    const words = text.split(' ');
    let charIndex = 0;

    return (
      <Wrapper
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={containerRef as any}
        className={className}
        aria-label={text}
      >
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const current = charIndex++;
              return (
                <span key={`${char}-${cIdx}`} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    animate={isInView ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                    transition={{
                      duration: 0.44,
                      delay: isInView ? delaySec + current * staggerSec : 0,
                      ease: SIGNATURE_EASE,
                    }}
                    className={`inline-block ${charClassName}`.trim()}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {wIdx < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        ))}
      </Wrapper>
    );
  }

  const words = text.split(' ');
  return (
    <Wrapper
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={containerRef as any}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} aria-hidden="true" className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: '105%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.44,
              delay: isInView ? delaySec + idx * staggerSec : 0,
              ease: SIGNATURE_EASE,
            }}
            className={`inline-block ${charClassName}`.trim()}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </Wrapper>
  );
}

interface SectionStageProps {
  id: string;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function SectionStage({
  id,
  ariaLabelledBy,
  ariaLabel,
  className = '',
  children,
}: SectionStageProps) {
  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      initial={{ opacity: 0.72, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.03 }}
      transition={{ duration: 0.55, ease: SIGNATURE_EASE }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function PageEntranceLine() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 1, opacity: 0.9 }}
      animate={{ scaleX: 0, opacity: 0 }}
      transition={{ duration: 0.55, delay: 0.08, ease: SIGNATURE_EASE }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-right bg-[var(--accent-primary)]"
    />
  );
}
