import { useEffect, useId, type CSSProperties, type ReactNode } from 'react';
import { Image } from './Image';
import { usePhone } from './usePhone';
import { clamp, cn, useControllableState, type MerachCommonProps } from './utils';

export interface MerachHotspot {
  key: string;
  /** Pin centre as percentages of the visible stage, independent of the image crop. */
  x: number;
  y: number;
  mobileX?: number;
  mobileY?: number;
  /** Optional desktop detail position as percentages, for art-directed compositions. */
  panelX?: number;
  panelY?: number;
  title: string;
  metric?: string;
  description: ReactNode;
  image?: string;
  imageAlt?: string;
}

export interface MerachImageHotspotsProps extends MerachCommonProps {
  src: string;
  alt: string;
  points: MerachHotspot[];
  /** Show just this pin at phone widths. Omit to show all points. */
  mobileKey?: string;
  /** null closes the callout. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (key: string | null) => void;
  /** Optional bottom overlay for heading and actions. */
  children?: ReactNode;
}

const percent = (n: number) => `${clamp(Number.isFinite(n) ? n : 50, 0, 100)}%`;

export function ImageHotspots({
  src, alt, points, mobileKey, value, defaultValue, onChange, children, className, style,
}: MerachImageHotspotsProps) {
  const phone = usePhone();
  const panelId = useId();
  const [key, select] = useControllableState<string | null>({
    value, defaultValue, onChange, finalValue: null,
  });
  const single = phone ? points.find(point => point.key === mobileKey) : undefined;
  const visible = single ? [single] : points;
  const active = key === null ? undefined : single ?? visible.find(point => point.key === key);

  // Reconcile an open annotation when its pin leaves the phone crop.
  useEffect(() => {
    if (single && key !== null && key !== single.key) select(single.key);
  }, [single, key, select]);

  useEffect(() => {
    if (!active) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest('[aria-modal="true"], dialog[open]')) return;
      select(null);
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [active, select]);

  const position = (point: MerachHotspot) => ({
    '--pin-x': percent(phone ? point.mobileX ?? point.x : point.x),
    '--pin-y': percent(phone ? point.mobileY ?? point.y : point.y),
    '--panel-x': !phone && point.panelX != null ? percent(point.panelX) : undefined,
    '--panel-y': !phone && point.panelY != null ? percent(point.panelY) : undefined,
  } as CSSProperties);

  return (
    <div
      className={cn('mv3-hotspots', className)}
      style={style}
      onClick={event => {
        if (!(event.target as Element).closest('.mv3-hotspot-pin, .mv3-hotspot-detail')) select(null);
      }}
    >
      <Image className="mv3-hotspot-photo" src={src} alt={alt} height="100%" radius="none" />
      {visible.map(point => (
        <button
          type="button"
          key={point.key}
          className="mv3-hotspot-pin"
          style={position(point)}
          aria-label={point.title}
          aria-controls={panelId}
          aria-expanded={point.key === active?.key}
          onClick={() => select(active?.key === point.key ? null : point.key)}
        >
          <span aria-hidden />
        </button>
      ))}
      <div
        id={panelId}
        className="mv3-hotspot-detail"
        aria-live="polite"
        hidden={!active}
        data-above={active && (phone ? active.mobileY ?? active.y : active.y) >= 40 && (phone || active.panelY == null)}
        style={active && position(active)}
      >
        {active && (
          <>
            <div>
              {active.metric && <small>{active.metric}</small>}
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
            {active.image && (
              <Image className="mv3-hotspot-thumbnail" src={active.image} alt={active.imageAlt ?? ''} height="100%" radius="md" />
            )}
          </>
        )}
      </div>
      {children && <div className="mv3-hotspot-caption mv3-wrap">{children}</div>}
    </div>
  );
}

ImageHotspots.displayName = 'Merach.ImageHotspots';
