import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Animation flavor: soft upward settle or gentle image scale-in */
  variant?: 'rise' | 'photo';
  /** Delay in ms for restrained sibling staggers */
  delay?: number;
}

/**
 * Lightweight, GPU-only scroll reveal that runs once per element.
 * Stays immediately visible if prefers-reduced-motion is enabled or
 * IntersectionObserver is unavailable.
 */
export function Reveal({
  children,
  className = '',
  variant = 'rise',
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const classes = `reveal reveal-${variant}${visible ? ' is-visible' : ''}${
    className ? ` ${className}` : ''
  }`;

  return (
    <div
      ref={ref}
      className={classes}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
