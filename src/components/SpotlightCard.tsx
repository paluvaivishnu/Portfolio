import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article';
  accent?: 'gold' | 'mint' | 'amber' | 'violet';
}

const ACCENT_COLORS: Record<NonNullable<SpotlightCardProps['accent']>, string> = {
  gold: 'rgba(212, 180, 138, 0.16)',
  mint: 'rgba(126, 200, 184, 0.16)',
  amber: 'rgba(240, 184, 110, 0.18)',
  violet: 'rgba(139, 92, 246, 0.18)',
};

const TOP_LINE_COLORS: Record<NonNullable<SpotlightCardProps['accent']>, string> = {
  gold: 'linear-gradient(90deg, transparent, rgba(212,180,138,0.6), rgba(142,184,196,0.4), transparent)',
  mint: 'linear-gradient(90deg, transparent, rgba(126,200,184,0.65), rgba(0,229,255,0.4), transparent)',
  amber: 'linear-gradient(90deg, transparent, rgba(240,184,110,0.7), rgba(125,226,255,0.4), transparent)',
  violet: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.65), rgba(34,211,238,0.45), transparent)',
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  as = 'div',
  accent = 'gold',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  const Component = as;

  return (
    <Component
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`editorial-glass group relative overflow-hidden rounded-2xl border border-white/[0.11] transition-all duration-300 hover:border-white/[0.22] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-75"
        style={{ background: TOP_LINE_COLORS[accent] }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(440px circle at ${cursor.x}px ${cursor.y}px, ${ACCENT_COLORS[accent]}, transparent 70%)`,
        }}
      />

      <div className="relative z-10">{children}</div>
    </Component>
  );
};
