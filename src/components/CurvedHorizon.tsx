import React, { useEffect, useRef } from 'react';

interface CurvedHorizonProps {
  fillClassName?: string;
}

/**
 * Scroll-driven curved section top edge (from reference `.curve-top`):
 * rises over the previous section as a dome and flattens smoothly on arrival.
 */
export const CurvedHorizon: React.FC<CurvedHorizonProps> = ({
  fillClassName = 'text-[var(--bg-charcoal)]',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;
    const section = svg.parentElement;
    if (!section) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) {
      path.setAttribute('d', 'M0 100 Q500 100 1000 100 Z');
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const top = section.getBoundingClientRect().top;
      const H = window.innerHeight || 800;
      const b = Math.min(Math.max((top - H * 0.1) / (H * 0.9), 0), 1);
      path.setAttribute('d', `M0 100 Q500 ${100 - 200 * b} 1000 100 Z`);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`curve-top ${fillClassName}`}
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path ref={pathRef} d="M0 100 Q500 -100 1000 100 Z" fill="currentColor" />
    </svg>
  );
};
