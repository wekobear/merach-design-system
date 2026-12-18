import type { ReactNode } from 'react';
import { Carousel } from './Carousel';
import { CarouselControls } from './CarouselControls';
import { usePhone } from './usePhone';
import { clamp, cn, type MerachCommonProps, useControllableState } from './utils';

export interface MerachBannerSlide {
  key: string;
  title: string;
  description?: ReactNode;
  src: string;
  alt: string;
  /** Opt into the original V3 treadmill crop. Other artwork uses cover. */
  crop?: 'training' | 'cover';
}
export interface MerachMediaBannerProps extends MerachCommonProps {
  slides: MerachBannerSlide[];
  ariaLabel: string;
  variant?: 'hero' | 'brand';
  activeIndex?: number;
  defaultIndex?: number;
  onChange?: (index: number) => void;
  actions?: (slide: MerachBannerSlide, phone: boolean) => ReactNode;
}

/** Keep just one heading and action group in the DOM, including during a transition. */
export function MediaBanner({
  slides, ariaLabel, variant = 'hero', activeIndex, defaultIndex = 0, onChange, actions, className, style,
}: MerachMediaBannerProps) {
  const phone = usePhone();
  const [current, select] = useControllableState({ value: activeIndex, defaultValue: defaultIndex, finalValue: 0, onChange });
  if (!slides.length) return null;
  const index = clamp(Math.trunc(current) || 0, 0, slides.length - 1);
  const slide = slides[index];
  const Heading = variant === 'hero' ? 'h1' : 'h2';
  const items = slides.map(({ key, src, alt, crop }) => ({
    key, content: <img className="mv3-art" data-crop={crop} src={src} alt={alt} loading={variant === 'brand' ? 'lazy' : 'eager'} />,
  }));
  return (
    <section aria-label={ariaLabel} className={cn('mv3-banner', 'mv3-' + variant, className)} style={style}>
      {slides.length > 1
        ? <Carousel items={items} activeIndex={index} onChange={select} className="mv3-stage"
            ariaLabel={ariaLabel} showArrows={false} showDots={false} />
        : items[0].content}
      <div className="mv3-wrap mv3-message">
        <div aria-live="polite">
          <Heading>{slide.title}</Heading>
          {slide.description && <p>{slide.description}</p>}
        </div>
        {actions && <div className="mv3-actions">{actions(slide, phone)}</div>}
      </div>
      <CarouselControls count={slides.length} activeIndex={index} onChange={select}
        showArrows={false} variant="hero" ariaLabel={ariaLabel} labels={slides.map(s => s.title)} />
    </section>
  );
}
