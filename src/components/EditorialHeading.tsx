import React, { useEffect, useRef, useState } from 'react';

interface EditorialHeadingProps {
  eyebrow?: string;
  title: string;
  as?: 'h2' | 'h3';
  className?: string;
  eyebrowClassName?: string;
  immediate?: boolean;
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
  immediate = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const checkImmediateViewport = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkImmediateViewport()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 }
    );

    io.observe(el);
    const fallbackTimer = window.setTimeout(checkImmediateViewport, 180);

    return () => {
      io.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [immediate]);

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
