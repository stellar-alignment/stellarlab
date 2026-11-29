import React, { useEffect, useRef } from 'react';

/**
 * Subtle React Bits-inspired Threads + DotGrid ambient canvas.
 * Restrained light-mode academic aesthetic with gentle harmonic motion.
 */
export const HeroConstellation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent?.clientWidth || window.innerWidth;
      height = canvas.height = parent?.clientHeight || 640;
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle dot grid
      const spacing = 30;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          const dx = (x - width * 0.5) / (width * 0.5);
          const dy = (y - height * 0.5) / (height * 0.5);
          const fade = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 0.85);
          const alpha = Math.max(0.03, 0.11 * fade);

          ctx.fillStyle = `rgba(129, 140, 248, ${(alpha * 1.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Subtle harmonic threads (alignment trajectories)
      const threadCount = 5;
      for (let t = 0; t < threadCount; t++) {
        const baseY = height * (0.28 + t * 0.13);
        ctx.beginPath();
        ctx.strokeStyle =
          t % 2 === 0
            ? 'rgba(129, 140, 248, 0.14)'
            : 'rgba(45, 212, 191, 0.10)';
        ctx.lineWidth = 1.25;

        for (let x = 0; x <= width; x += 18) {
          const normX = x / Math.max(width, 1);
          const wave1 = Math.sin(normX * 4.5 + time * 0.9 + t * 0.8) * 18;
          const wave2 = Math.cos(normX * 2.2 - time * 0.6 + t * 1.4) * 10;

          let pointerPull = 0;
          if (pointerRef.current.active && !prefersReducedMotion) {
            const dist = Math.hypot(x - pointerRef.current.x, baseY - pointerRef.current.y);
            if (dist < 180) {
              pointerPull = ((180 - dist) / 180) * ((pointerRef.current.y - baseY) * 0.18);
            }
          }

          const y = baseY + wave1 + wave2 + pointerPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        time += 0.014;
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
