import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'button' | 'interactive';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const target = { x: -120, y: -120 };
    const ring = { x: -120, y: -120 };
    let visible = false;
    let variant: CursorVariant = 'default';
    let pressed = false;
    let rafId = 0;

    const resolveVariant = (el: EventTarget | null): CursorVariant => {
      if (!(el instanceof Element)) return 'default';
      if (el.closest('button, .btn-cinematic-primary, .btn-cinematic-secondary')) {
        return 'button';
      }
      if (el.closest('a, [role="button"], input, textarea, select, label')) {
        return 'interactive';
      }
      return 'default';
    };

    const render = () => {
      ring.x += (target.x - ring.x) * 0.18;
      ring.y += (target.y - ring.y) * 0.18;

      if (dotRef.current && ringRef.current) {
        const opacity = visible ? '1' : '0';
        dotRef.current.style.opacity = opacity;
        ringRef.current.style.opacity = opacity;

        const dotScale = pressed ? 0.55 : variant === 'button' ? 0.5 : variant === 'interactive' ? 0.75 : 1;
        const ringScale = pressed ? 0.92 : variant === 'button' ? 1.7 : variant === 'interactive' ? 1.4 : 1;

        dotRef.current.style.transform = `translate3d(${target.x - 2.5}px, ${
          target.y - 2.5
        }px, 0) scale(${dotScale})`;

        ringRef.current.style.transform = `translate3d(${ring.x - 15}px, ${
          ring.y - 15
        }px, 0) scale(${ringScale})`;
        ringRef.current.style.borderColor =
          variant === 'default' ? 'var(--border-strong)' : 'var(--accent-primary)';
        ringRef.current.style.backgroundColor =
          variant === 'button'
            ? 'var(--accent-soft)'
            : variant === 'interactive'
              ? 'rgba(197, 170, 121, 0.06)'
              : 'transparent';
      }
      rafId = window.requestAnimationFrame(render);
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        visible = true;
      }
      variant = resolveVariant(e.target);
    };

    const onMouseDown = () => {
      pressed = true;
    };
    const onMouseUp = () => {
      pressed = false;
    };
    const onMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-[30px] w-[30px] rounded-full border border-[var(--border-strong)] opacity-0 transition-[border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[5px] w-[5px] rounded-full bg-[var(--accent-primary)] opacity-0 will-change-transform"
      />
    </div>
  );
}
