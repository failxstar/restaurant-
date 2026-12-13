import React, { useEffect, useRef, useState } from 'react';

interface EditorialHeadingProps {
  eyebrow?: string;
  title: string;
  as?: 'h2' | 'h3';
  className?: string;
  eyebrowClassName?: string;
}

/**
 * Matches the reference title-reveal choreography:
 * words rise cleanly out of clipped lines with subtle de-blur,
 * while the eyebrow label tightens its letter-spacing into place.
 */
export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  eyebrow,
  title,
  as = 'h2',
  className = '',
  eyebrowClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = title.split(/\s+/).filter(Boolean);
  const Tag = as;

  return (
    <div ref={containerRef}>
      {eyebrow && (
        <p
          className={`ey ${visible ? 'in' : ''} text-[11px] uppercase text-[var(--accent-gold)] mb-3 ${eyebrowClassName}`}
        >
          {eyebrow}
        </p>
      )}
      <Tag className={`tw ${visible ? 'in' : ''} ${className}`}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="w">
              <span style={{ '--i': idx } as React.CSSProperties}>{word}</span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    </div>
  );
};
