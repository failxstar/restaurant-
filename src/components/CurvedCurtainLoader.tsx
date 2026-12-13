import React, { useEffect, useRef, useState } from 'react';
import { restaurantConfig } from '../config/restaurantConfig';

/**
 * Curved curtain entrance loader inspired by the reference site's
 * SVG bottom-bow lift-away transition, rendered in Umami Nation's
 * deep charcoal and burnished gold palette.
 */
export const CurvedCurtainLoader: React.FC = () => {
  const [gone, setGone] = useState(false);
  const [ready, setReady] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const content = contentRef.current;
    if (!loader || !svg || !path || !content) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = calm ? 350 : 1250;

    const timer = window.setTimeout(() => {
      if (calm || !window.innerWidth || !window.innerHeight) {
        setGone(true);
        return;
      }

      const W = window.innerWidth;
      const H = window.innerHeight;
      const CURVE = W < 768 ? 60 : 120;
      const DURATION = 1050;

      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

      const draw = (y: number) => {
        const bow = CURVE * Math.min(y / (H / 4), 1);
        path.setAttribute('d', `M0 0 L0 ${y} Q${W / 2} ${y - bow} ${W} ${y} L${W} 0 Z`);
      };

      const start = H + CURVE;
      draw(start);
      setReady(true);

      const t0 = performance.now();
      const frame = (now: number) => {
        const k = Math.min((now - t0) / DURATION, 1);
        const y = start * (1 - ease(k));
        draw(y);
        content.style.transform = `translateY(${-(start - y)}px)`;
        content.style.opacity = String(1 - Math.min(k * 4, 1));
        if (k < 1) {
          requestAnimationFrame(frame);
        } else {
          setGone(true);
        }
      };

      requestAnimationFrame(frame);
    }, waitMs);

    return () => window.clearTimeout(timer);
  }, []);

  if (gone) return null;

  return (
    <div
      ref={loaderRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none select-none"
    >
      <svg
        ref={svgRef}
        className={`absolute inset-0 w-full h-full ${ready ? '' : 'bg-[var(--bg-obsidian)]'}`}
        preserveAspectRatio="none"
      >
        <path ref={pathRef} fill="var(--bg-obsidian)" />
      </svg>

      <div ref={contentRef} className="relative z-10 flex flex-col items-center gap-5 text-[var(--ink-cream)]">
        <div className="w-24 h-24 rounded-full overflow-hidden border border-[var(--accent-gold)]/60 bg-[#232829] shadow-2xl">
          <img
            src={restaurantConfig.logoUrl}
            alt={restaurantConfig.provisionalName}
            className="w-full h-full object-cover scale-110"
          />
        </div>
        <div className="text-center space-y-1">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--ink-cream)]/90">
            {restaurantConfig.provisionalName}
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
            {restaurantConfig.brandSubline}
          </p>
        </div>
      </div>
    </div>
  );
};
