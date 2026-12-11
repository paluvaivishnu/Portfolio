import React, { useEffect, useRef } from 'react';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tint: 'cyan' | 'gold' | 'violet';
}

export const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const count = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
    const nodes: StarNode[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: 0.9 + Math.random() * 1.25,
      tint: idx % 5 === 0 ? 'gold' : idx % 3 === 0 ? 'violet' : 'cyan',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const tintRgb = (tint: StarNode['tint']) => {
      if (tint === 'gold') return '212, 180, 138';
      if (tint === 'violet') return '139, 92, 246';
      return '142, 184, 196';
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        const distMouse = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        const boost = distMouse < 180 ? (1 - distMouse / 180) * 0.42 : 0;
        const rgb = tintRgb(n.tint);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + boost * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${0.26 + boost})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * (0.09 + boost * 0.28);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Drifting Blueprint Grid */}
      <div className="blueprint-grid absolute inset-0 opacity-90" />

      {/* Live Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />

      {/* Subtle Film Grain */}
      <div className="film-grain absolute inset-0" />

      {/* Viewport Registration Corner Brackets */}
      <div className="fixed inset-4 hidden pointer-events-none sm:block">
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/10" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-white/10" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/10" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/10" />
      </div>
    </div>
  );
};
