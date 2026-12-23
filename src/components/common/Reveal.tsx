import React, { useEffect, useRef, useState } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: RevealDirection;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const effectiveDelay = Math.min(delay, 0.28);

  // Subtle masked clip-up reveal matching editorial agency motion
  const hiddenTransform =
    direction === 'scale'
      ? 'translate3d(0, 28px, 0) scale(0.97)'
      : direction === 'left'
        ? 'translate3d(-18px, 24px, 0)'
        : direction === 'right'
          ? 'translate3d(18px, 24px, 0)'
          : 'translate3d(0, 100%, 0)';

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
          transition: `transform 620ms cubic-bezier(0.16, 1, 0.3, 1) ${effectiveDelay}s, opacity 420ms ease ${effectiveDelay}s`,
          willChange: visible ? 'auto' : 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
}
