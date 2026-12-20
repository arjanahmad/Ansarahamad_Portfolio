import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Info } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { highlightsData } from '../data/portfolio';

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
    const duration = 700;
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.14 });

  return (
    <motion.section
      id="highlights"
      ref={sectionRef}
      aria-labelledby="highlights-heading"
      initial={{ opacity: 0.72, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-20 dark:opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--glow-champagne) 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div id="highlights-heading">
            <SectionHeader
              chapter="04"
              eyebrow={highlightsData.eyebrow}
              title={highlightsData.title}
            />
          </div>

          <Reveal delayMs={70}>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
              <Building2
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{highlightsData.attribution}</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {highlightsData.metrics.map((metric, index) => (
            <Reveal key={metric.id} delayMs={index * 75}>
              <InteractiveCard className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div>
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[var(--accent-primary)] sm:text-4xl lg:text-[2.85rem]">
                    <AnimatedCounter
                      target={metric.numericTarget}
                      suffix={metric.suffix}
                      active={isInView}
                    />
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {metric.label}
                  </h3>
                </div>
                <p className="mt-4 border-t border-[var(--border-subtle)] pt-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {metric.context}
                </p>
              </InteractiveCard>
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
    </motion.section>
  );
}
