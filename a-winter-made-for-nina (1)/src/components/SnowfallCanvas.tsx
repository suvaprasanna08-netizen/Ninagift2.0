import { useEffect, useRef } from 'react';

interface SnowfallCanvasProps {
  density?: number;
  speed?: number;
  sparkle?: boolean;
  className?: string;
}

export function SnowfallCanvas({
  density = 75,
  speed = 1,
  sparkle = false,
  className = '',
}: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Flake {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      alpha: number;
      gold: boolean;
      phase: number;
    }

    const flakes: Flake[] = Array.from({ length: density }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.8,
      vy: (Math.random() * 0.75 + 0.35) * speed,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.55 + 0.25,
      gold: sparkle && i % 7 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let time = 0;

    const draw = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(time + f.phase) * 0.28;
        if (f.y > height + 10) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -8;
        if (f.x < -10) f.x = width + 8;

        ctx.beginPath();
        const twinkle = f.gold ? 0.6 + 0.4 * Math.sin(time * 2.4 + f.phase) : 1;
        ctx.globalAlpha = f.alpha * twinkle;
        ctx.fillStyle = f.gold ? '#f3d796' : '#f7f8fc';
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density, speed, sparkle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
