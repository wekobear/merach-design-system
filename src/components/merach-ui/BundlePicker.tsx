import { useId } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Image } from './Image';
import { Price } from './Price';
import { Radio, RadioGroup } from './Radio';
import { Tag } from './Tag';
import { usePhone } from './usePhone';
import { cn, formatFixed, formatThousands, useControllableState, type MerachCommonProps } from './utils';

export interface MerachBundleFact {
  label: string;
  value: string;
}

export interface MerachBundleOption {
  key: string;
  label: string;
  name: string;
  ariaLabel?: string;
  disabled?: boolean;
  price: number;
  originalPrice?: number;
  savings?: string;
  discount?: string;
  image: string;
  imageAlt: string;
  facts?: MerachBundleFact[];
  summary?: string;
  items?: string[];
}

export interface MerachBundlePickerProps extends MerachCommonProps {
  title: string;
  subtitle?: string;
  options: MerachBundleOption[];
  /** Currency shown in both the option and total. @default "$" */
  symbol?: string;
  value?: string;
  /** @default first enabled option */
  defaultValue?: string;
  onChange?: (key: string) => void;
  ariaLabel?: string;
  detailText?: string;
  addText?: string;
  onDetail?: (option: MerachBundleOption) => void;
  onAdd?: (option: MerachBundleOption) => void;
}

export function BundlePicker({
  title, subtitle, options, symbol = '$', value, defaultValue, onChange,
  ariaLabel, detailText = 'Learn More', addText = 'Add to Cart', onDetail, onAdd, className, style,
}: MerachBundlePickerProps) {
  const headingId = useId();
  const phone = usePhone();
  const first = options.find(option => !option.disabled);
  const [key, setKey] = useControllableState<string | undefined>({
    value, defaultValue, finalValue: first?.key,
    onChange: next => { if (next !== undefined) onChange?.(next); },
  });
  const selected = options.find(option => option.key === key && !option.disabled) ?? first ?? options[0];
  if (!selected) return null;

  return (
    <section className={cn('mv3-bundle', className)} style={style} aria-labelledby={headingId}>
      <div className="mv3-bundle-art">
        <Image src={selected.image} alt={selected.imageAlt} height="100%" radius="none" />
        {selected.discount && <Tag preset="discount">{selected.discount}</Tag>}
      </div>
      <div className="mv3-bundle-config">
        <h2 id={headingId}>
          {title}
          {subtitle && <><span className="mv3-bundle-divider"> — </span><span>{subtitle}</span></>}
        </h2>
        {!!selected.facts?.length && (
          <dl className="mv3-bundle-facts">
            {selected.facts.map((fact, index) => (
              <div key={index}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
        )}
        <RadioGroup<string | null>
          variant="bundle"
          ariaLabel={ariaLabel ?? title}
          value={first ? selected.key : null}
          disabled={!first}
          onChange={next => { if (next !== null) setKey(next); }}
        >
          {options.map(option => (
            <Radio
              key={option.key}
              value={option.key}
              ariaLabel={option.ariaLabel}
              disabled={option.disabled}
              tierLabel={option.label}
              amount={symbol + formatThousands(formatFixed(option.price, Number.isInteger(option.price) ? 0 : 2))}
            >
              {option.name}
            </Radio>
          ))}
        </RadioGroup>
        {!!selected.items?.length && (
          <details className="mv3-bundle-list" open={!phone}>
            <summary>
              {selected.summary ?? selected.items.join(' + ')}
              <ChevronRight aria-hidden strokeWidth={3} />
            </summary>
            <ul>{selected.items.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </details>
        )}
        <div className="mv3-bundle-actions">
          <Price
            preset="bundle"
            price={selected.price}
            originalPrice={selected.originalPrice}
            symbol={symbol}
            tag={selected.savings && <Tag preset="savings">{selected.savings}</Tag>}
          />
          {onDetail && (
            <Button preset="bundle" variant="white" block onClick={() => onDetail(selected)}>{detailText}</Button>
          )}
          {onAdd && (
            <Button preset="bundle" block disabled={selected.disabled} onClick={() => onAdd(selected)}>{addText}</Button>
          )}
        </div>
      </div>
    </section>
  );
}

BundlePicker.displayName = 'Merach.BundlePicker';
