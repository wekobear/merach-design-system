import type { ReactNode } from 'react';
import { cn, type MerachCommonProps } from './utils';

export interface MerachAwardItem {
  key: string;
  icon: ReactNode;
  label: string;
}
export interface MerachAwardStripProps extends MerachCommonProps {
  items: MerachAwardItem[];
  ariaLabel: string;
  /** Seconds per group. Set to 0 to disable. */
  duration?: number;
}

export function AwardStrip({ items, ariaLabel, duration = 28, className, style }: MerachAwardStripProps) {
  if (!items.length) return null;
  // Fill both sides of the seam, including the one-item case. Clones stay out of the accessibility tree.
  const copies = Math.ceil(5 / items.length) + 1;
  return (
    <section aria-label={ariaLabel} tabIndex={0} style={style}
      className={cn('mv3-awards', duration > 0 && 'mv3-moving', className)}>
      {Array.from({ length: copies }, (_, i) => (
        <ul key={i} aria-hidden={i > 0} inert={i > 0}
          style={{ animationDuration: Math.max(0, duration) + 's' }}>
          {items.map(item => (
            <li key={item.key}><span aria-hidden>{item.icon}</span>{item.label}</li>
          ))}
        </ul>
      ))}
    </section>
  );
}
