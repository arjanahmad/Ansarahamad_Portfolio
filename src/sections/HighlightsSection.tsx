import { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { highlightsData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  active: boolean;
}

function AnimatedCounter({ target, suffix, active }: AnimatedCounterProps) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    if (!active) {
      setCount(0);
      return;
    }

    let rafId = 0;
    const duration = 620;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function HighlightsSection() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -24px 0px',
  });

  return (
    <section
      id="highlights"
      ref={sectionRef}
      aria-labelledby="highlights-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="highlights-heading">
          <SectionHeader eyebrow={highlightsData.eyebrow} title={highlightsData.title} />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlightsData.metrics.map((metric, index) => (
            <Reveal key={metric.id} delayMs={index * 65}>
              <div className="interactive-card flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                <div>
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[var(--accent-primary)] sm:text-4xl">
                    <AnimatedCounter
                      target={metric.numericTarget}
                      suffix={metric.suffix}
                      active={isVisible}
                    />
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                    {metric.label}
                  </h3>
                </div>
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {metric.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={180}>
          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>{highlightsData.disclaimer}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
