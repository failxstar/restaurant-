import React from 'react';

export const StaticHeroFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-[1]"
    style={{
      background: 'var(--hero-radial)',
    }}
  />
);
