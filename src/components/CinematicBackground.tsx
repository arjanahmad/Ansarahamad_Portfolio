import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  isChampagne: boolean;
}

interface HeroStarfieldProps {
  theme: ThemeMode;
}

export function HeroStarfield({ theme }: HeroStarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: ParticleNode[] = [];
    let rafId = 0;
    const pointer = { x: -999, y: -999, normX: 0.5, normY: 0.5, active: false };

    const initParticles = () => {
      const count = width < 640 ? 24 : width < 1024 ? 38 : 56;
      particles = Array.from({ length: count }, (_, idx) => {
        const depth = 0.35 + (idx % 3) * 0.32;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16 * depth,
          vy: (Math.random() - 0.5) * 0.14 * depth,
          radius: 0.85 + (idx % 3) * 0.5,
          depth,
          alpha: 0.32 + Math.random() * 0.5,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.008 + Math.random() * 0.012,
          isChampagne: idx % 5 !== 0,
        };
      });
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const champagneRgb = isDark ? '197, 170, 121' : '140, 114, 71';
      const creamRgb = isDark ? '247, 245, 239' : '20, 21, 20';
      const maxDist = width < 640 ? 96 : 138;
      const pointerRadius = 160;

      const parallaxX = pointer.active ? (pointer.normX - 0.5) * 18 : 0;
      const parallaxY = pointer.active ? (pointer.normY - 0.5) * 12 : 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.twinklePhase += p.twinkleSpeed;

          // Gentle interactive mouse-responsive drift on desktop
          if (isFinePointer && pointer.active) {
            const dxp = p.x - pointer.x;
            const dyp = p.y - pointer.y;
            const distP = Math.hypot(dxp, dyp);
            if (distP > 4 && distP < pointerRadius) {
              const force = ((pointerRadius - distP) / pointerRadius) * 0.28;
              p.x += (dxp / distP) * force;
              p.y += (dyp / distP) * force;
            }
          }

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        const px = p.x + parallaxX * p.depth;
        const py = p.y + parallaxY * p.depth;

        // Constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const ox = other.x + parallaxX * other.depth;
          const oy = other.y + parallaxY * other.depth;
          const dx = px - ox;
          const dy = py - oy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.16 : 0.09);
            ctx.strokeStyle = `rgba(${champagneRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(ox, oy);
            ctx.stroke();
          }
        }

        // Connect nearby particles to cursor gently on desktop
        if (isFinePointer && pointer.active) {
          const dxm = px - pointer.x;
          const dym = py - pointer.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < pointerRadius) {
            const mAlpha = (1 - distM / pointerRadius) * (isDark ? 0.28 : 0.14);
            ctx.strokeStyle = `rgba(${champagneRgb}, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        const twinkle = 0.72 + Math.sin(p.twinklePhase) * 0.28;
        const baseAlpha = (isDark ? p.alpha : p.alpha * 0.55) * twinkle;
        const colorRgb = p.isChampagne ? champagneRgb : creamRgb;

        // Soft ambient glow ring for larger stars (GPU-friendly dual-arc)
        if (p.radius > 1.35 && isDark) {
          ctx.fillStyle = `rgba(${colorRgb}, ${(baseAlpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${colorRgb}, ${baseAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame();
      }
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.normX = Math.min(1, Math.max(0, x / rect.width));
      pointer.normY = Math.min(1, Math.max(0, y / rect.height));
      pointer.active = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    drawFrame();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Drifting atmospheric gradients */}
      <div
        className="animate-atmosphere-a absolute -left-[12%] -top-[18%] h-[540px] w-[540px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--glow-champagne) 0%, transparent 72%)' }}
      />
      <div
        className="animate-atmosphere-b absolute -bottom-[18%] -right-[10%] h-[580px] w-[580px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--glow-olive) 0%, transparent 72%)' }}
      />
      {/* Moving subtle light beam */}
      <div
        className="animate-light-beam absolute left-1/4 top-[-20%] h-[140%] w-[280px] blur-[72px]"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, var(--beam-color) 45%, transparent 100%)',
        }}
      />
      {/* Fine film grain */}
      <div className="bg-film-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.045]" />
    </div>
  );
}
