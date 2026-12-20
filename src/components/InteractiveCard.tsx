import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
  style?: CSSProperties;
  enableTilt?: boolean;
}

export function InteractiveCard({
  children,
  className = '',
  as: Component = 'div',
  style,
  enableTilt = true,
}: InteractiveCardProps) {
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (!enableTilt || typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, [enableTilt]);

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);

    if (canTilt && rect.width > 0 && rect.height > 0) {
      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      const rotateY = (nx * 3.2).toFixed(2);
      const rotateX = (-ny * 3.2).toFixed(2);
      el.style.transform = `perspective(920px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }
  };

  const onMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <Component
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={style}
      className={`cinematic-card ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
