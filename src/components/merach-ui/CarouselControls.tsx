import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { clamp, cn, type MerachCommonProps } from './utils';

export type MerachCarouselControlsVariant = 'standard' | 'hero';

export interface MerachCarouselControlsProps extends MerachCommonProps {
  /** No controls for a single slide or an empty gallery. */
  count: number;
  /** Zero-based page index, bounded to the current page count. */
  activeIndex: number;
  onChange: (index: number) => void;
  ariaLabel: string;
  /** @default "standard" */
  variant?: MerachCarouselControlsVariant;
  /** Defaults to desktop arrows on the standard pager. Explicit settings take precedence. */
  showArrows?: boolean;
  /** @default true */
  loop?: boolean;
  labels?: string[];
  previousLabel?: string;
  nextLabel?: string;
}

export function CarouselControls({
  count, activeIndex, onChange, ariaLabel, variant = 'standard', showArrows,
  loop = true, labels, previousLabel = 'Previous', nextLabel = 'Next', className, style,
}: MerachCarouselControlsProps) {
  if (!Number.isInteger(count) || count < 2) return null;
  const current = clamp(Math.trunc(activeIndex) || 0, 0, count - 1);
  const pageAt = (index: number) => loop ? (index + count) % count : clamp(index, 0, count - 1);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = pageAt(index - step); break;
      case 'ArrowRight': next = pageAt(index + step); break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(':scope > button')[next]?.focus();
    if (next !== current) onChange(next);
  }

  return (
    <div role="group" aria-label={ariaLabel}
      className={cn('mv3-pager', variant === 'hero' && 'mv3-pager-hero', showArrows == null && 'mv3-pager-auto', className)} style={style}>
      <div className="mv3-marks">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} className="mv3-page" type="button"
            aria-label={labels?.[i] ?? (i + 1) + ' / ' + count}
            aria-pressed={i === current}
            onKeyDown={event => navigate(event, i)}
            onClick={() => onChange(i)}>
            <span className="mv3-page-mark" aria-hidden />
          </button>
        ))}
      </div>
      {(showArrows ?? variant !== 'hero') && [-1, 1].map(delta => {
        const Icon = delta < 0 ? ChevronLeft : ChevronRight;
        const next = pageAt(current + delta);
        return (
          <button type="button" key={delta} className="mv3-arrow"
            aria-label={delta < 0 ? previousLabel : nextLabel}
            disabled={next === current}
            onClick={() => onChange(next)}>
            <Icon size={24} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
