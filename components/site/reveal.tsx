import type { CSSProperties, ElementType, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Delay in ms (stagger). */
  delay?: number;
  /** Optional variant: default fades up; "scale" grows slightly. */
  variant?: 'up' | 'scale' | 'fade';
}

/**
 * Server-safe wrapper. It only emits `data-reveal`; the single `<RevealObserver />`
 * mounted by the page flips `data-in` when the element enters the viewport.
 */
export function Reveal({ children, as, className, delay = 0, variant = 'up' }: RevealProps) {
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag
      data-reveal={variant}
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
