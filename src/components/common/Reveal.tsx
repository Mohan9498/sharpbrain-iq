import React, { useEffect, useRef, useState } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: RevealDirection;
  once?: boolean;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    if (once && visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = Boolean(entries[0]?.isIntersecting);
        if (once) {
          if (isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        } else {
          setVisible(isIntersecting);
        }
      },
      { threshold: 0.14, rootMargin: once ? '0px 0px -36px 0px' : '-40px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, visible]);

  const effectiveDelay = Math.min(delay * 1.4, 0.42);

  // Subtle masked clip-up reveal matching editorial agency motion
  const hiddenTransform =
    direction === 'scale'
      ? 'translate3d(0, 20px, 0) scale(0.98)'
      : direction === 'left'
        ? 'translate3d(-14px, 18px, 0)'
        : direction === 'right'
          ? 'translate3d(14px, 18px, 0)'
          : 'translate3d(0, 24px, 0)';

  return (
    <div ref={ref} className={className}>
      <div
        className={className.includes('h-full') ? 'h-full' : undefined}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
          transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${effectiveDelay}s, opacity 780ms ease ${effectiveDelay}s`,
          willChange: visible ? 'auto' : 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
}
