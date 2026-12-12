import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: 'div' | 'article' | 'li' | 'aside';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  as: Component = 'div',
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const style: CSSProperties | undefined =
    isVisible && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined;

  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      style={style}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
