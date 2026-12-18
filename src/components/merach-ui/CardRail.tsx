import { Children, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { CarouselControls } from './CarouselControls';
import { usePhone } from './usePhone';
import { cn, type MerachCommonProps } from './utils';

export type MerachRailLayout = 'category' | 'scene' | 'benefit' | 'review' | 'discount' | 'guide';
export interface MerachCardRailProps extends MerachCommonProps {
  layout: MerachRailLayout;
  ariaLabel: string;
  children: ReactNode;
  onPageChange?: (index: number) => void;
}

// Use actual card offsets. A partially visible last item shares the right-aligned stop.
function measure(track: HTMLElement, layout: MerachRailLayout) {
  const cards = Array.from(track.children) as HTMLElement[];
  const end = track.scrollWidth - track.clientWidth;
  if (end <= 0 || cards.length < 2) return [0];
  const stride = (cards[1].offsetLeft - cards[0].offsetLeft) || track.clientWidth;
  const page = layout === 'benefit' ? 3 : layout === 'category' ? Math.max(1, Math.floor(track.clientWidth / stride)) : 1;
  const positions = [0];
  for (let i = page; i < cards.length; i += page) {
    const x = cards[i].offsetLeft - cards[0].offsetLeft;
    if (end - x < stride / 2) break;
    positions.push(x);
  }
  return [...positions, end];
}

export function CardRail({ layout, ariaLabel, children, onPageChange, className, style }: MerachCardRailProps) {
  const phone = usePhone();
  const track = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);
  const count = cards.length;
  const rotate = layout === 'discount' || (!phone && layout === 'scene');
  const scroll = phone && layout !== 'discount';
  const [stops, setStops] = useState([0]);
  const [index, setIndex] = useState(0);
  const start = rotate && layout === 'discount' ? Math.max(0, count - 1) : 0;
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    setIndex(start);
    el.scrollLeft = 0;
    if (!scroll) return;
    const resize = () => setStops(measure(el, layout));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    return () => observer.disconnect();
  }, [scroll, layout, count, start]);
  const offset = rotate && count ? (index + count - start) % count : 0;
  const change = (next: number) => {
    if (next === index) return;
    setIndex(next);
    onPageChange?.(next);
  };
  const sync = () => {
    const x = track.current?.scrollLeft ?? 0;
    change(stops.reduce((best, value, i) => Math.abs(x - value) < Math.abs(x - stops[best]) ? i : best, 0));
  };
  return (
    <div className={cn('mv3-rail', 'mv3-rail-' + layout, className)} style={style} role="region" aria-label={ariaLabel}>
      <div ref={track} className="mv3-track" onScroll={scroll ? sync : undefined}>
        {cards.slice(offset)}{cards.slice(0, offset)}
      </div>
      {(rotate || scroll) && (
        <CarouselControls count={rotate ? count : stops.length}
          activeIndex={index} ariaLabel={ariaLabel} showArrows={rotate && !phone}
          className={layout === 'discount' ? 'mv3-wrap' : undefined}
          onChange={next => {
            if (rotate) change(next);
            else track.current?.scrollTo({ left: stops[next], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          }} />
      )}
    </div>
  );
}
