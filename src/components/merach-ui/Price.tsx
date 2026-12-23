import type { AriaAttributes, ReactNode } from 'react';
import { cn, formatFixed, formatThousands, parseDecimal, type MerachCommonProps } from './utils';

/* Formatted current and original prices with tabular numerals. */

export type MerachPriceSize = 'sm' | 'md' | 'lg' | 'xl';
export type MerachPriceTone = 'default' | 'brand' | 'promo';
export type MerachPricePreset = 'bundle';

export interface MerachPriceProps extends MerachCommonProps {
  price: number | string;
  originalPrice?: number | string;
  /** @default "¥" */
  symbol?: string;
  /** @default 2 */
  digits?: number;
  /**
   * Group the integer part with thousands separators.
   * @default true
   */
  thousands?: boolean;
  /** @default "md" */
  size?: MerachPriceSize;
  /** @default "default" */
  tone?: MerachPriceTone;
  /** Full-size amount, compare-at price and savings in a responsive row. */
  preset?: MerachPricePreset;
  /** Use polite for a changing total. Static prices do not announce updates. */
  'aria-live'?: AriaAttributes['aria-live'];
  /** Slot for a Tag (e.g. 限时直降). */
  tag?: ReactNode;
}

const SIZES = {
  sm: { main: 'text-[15px]', minor: 'text-[11px]', symbol: 'text-[11px]', original: 'text-[12px]' },
  md: { main: 'text-[19px]', minor: 'text-[13px]', symbol: 'text-[13px]', original: 'text-[13px]' },
  lg: { main: 'text-[25px]', minor: 'text-[16px]', symbol: 'text-[15px]', original: 'text-[14px]' },
  xl: { main: 'text-[32px]', minor: 'text-[19px]', symbol: 'text-[18px]', original: 'text-[15px]' },
} as const;

const TONES = {
  default: 'text-[var(--foreground)]',
  brand: 'text-[#0369A1] dark:text-[#14C3FF]',
  promo: 'text-[var(--merach-v3-promo-text)] dark:text-[#FF7049]',
} as const;

function parsePrice(price: number | string) {
  if (typeof price === 'number') return Number.isFinite(price) ? price : undefined;
  const text = price.trim();
  const grouped = /^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(text);
  return parseDecimal(grouped ? text.replaceAll(',', '') : text);
}

export const Price: React.FC<MerachPriceProps> = ({
  price,
  originalPrice,
  symbol = '¥',
  digits = 2,
  thousands = true,
  size = 'md',
  tone = 'default',
  preset,
  'aria-live': live,
  tag,
  className,
  style,
}) => {
  const format = (value: number) => {
    const [integer, decimal] = formatFixed(value, digits).split('.');
    const sign = integer.startsWith('-') ? '-' : '';
    const absolute = sign ? integer.slice(1) : integer;
    return { sign, integer: thousands ? formatThousands(absolute) : absolute, decimal };
  };
  const numeric = parsePrice(price);
  const formatted = numeric === undefined ? undefined : format(numeric);
  const originalNumeric = originalPrice === undefined ? undefined : parsePrice(originalPrice);
  const original = originalNumeric === undefined ? undefined : format(originalNumeric);
  const fallback = typeof price === 'string' ? price.trim() || '—' : '—';
  if (preset === 'bundle') {
    const amount = (value: ReturnType<typeof format>) =>
      value.sign + symbol + value.integer + (value.decimal === undefined ? '' : '.' + value.decimal);
    return (
      <div className={cn('mv3-bundle-price', className)} style={style} aria-live={live}>
        <strong data-tone={tone}>
          {formatted ? amount(formatted) : fallback}
        </strong>
        {original && <s>{amount(original)}</s>}
        {tag}
      </div>
    );
  }

  const s = SIZES[size];

  return (
    <div className={cn('inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 font-[family-name:var(--merach-v3-font)] tabular-nums', className)} style={style} aria-live={live}>
      <span
        className={cn(
          'inline-flex items-baseline font-semibold leading-none tabular-nums',
          TONES[tone],
        )}
      >
        {formatted ? (
          <>
            <span className={cn('mr-0.5 font-medium', s.symbol)}>{formatted.sign}{symbol}</span>
            <span className={s.main}>{formatted.integer}</span>
            {formatted.decimal !== undefined && <span className={cn('font-medium', s.minor)}>.{formatted.decimal}</span>}
          </>
        ) : (
          <span className={s.main}>{fallback}</span>
        )}
      </span>

      {original && (
        <span className={cn('leading-none text-[var(--merach-gray-7)] tabular-nums', s.original)}>
          <span className="sr-only">原价 </span>
          <s>{original.sign}{symbol}{original.integer}{original.decimal !== undefined && `.${original.decimal}`}</s>
        </span>
      )}

      {tag && <span className="inline-flex items-center">{tag}</span>}
    </div>
  );
};

Price.displayName = 'Merach.Price';
