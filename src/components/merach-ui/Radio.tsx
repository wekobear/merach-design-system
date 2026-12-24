import { createContext, useContext, useId } from 'react';
import type { ReactNode } from 'react';
import { cn, useControllableState, type MerachCommonProps } from './utils';

/* Grouped native radio controls with dot, pill and bundle variants. */

export type MerachRadioVariant = 'dot' | 'pill' | 'bundle';
export type MerachBundleLayout = 'tiers' | 'list';

interface RadioGroupContextValue {
  value: unknown;
  disabled: boolean;
  variant: MerachRadioVariant;
  bundleLayout: MerachBundleLayout;
  onSelect: (value: unknown) => void;
  name: string;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export type MerachRadioGroupDirection = 'horizontal' | 'vertical';

export interface MerachRadioGroupProps<T = unknown> extends MerachCommonProps {
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** @default "horizontal" */
  direction?: MerachRadioGroupDirection;
  /** @default "dot" */
  variant?: MerachRadioVariant;
  /** Choose a tier grid (default) or a single-select list for variant="bundle". */
  bundleLayout?: MerachBundleLayout;
  /** Optional localized summary beside the list label, e.g. "1 selected". */
  selectedCount?: ReactNode;
  /** @default false */
  disabled?: boolean;
  children: ReactNode;
  ariaLabel?: string;
}

export function RadioGroup<T = unknown>(props: MerachRadioGroupProps<T>) {
  const {
    value: valueProp,
    defaultValue,
    onChange,
    direction = 'horizontal',
    variant = 'dot',
    bundleLayout = 'tiers',
    selectedCount,
    disabled = false,
    children,
    className,
    style,
    ariaLabel,
  } = props;

  const name = useId();
  const list = variant === 'bundle' && bundleLayout === 'list';
  const [value, setValue] = useControllableState<unknown>({
    value: valueProp,
    defaultValue,
    finalValue: undefined,
    onChange: (v) => onChange?.(v as T),
  });

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      className={cn(
        list ? 'mv3-bundle-options' : variant === 'bundle' ? 'mv3-bundle-tiers' : direction === 'horizontal'
          ? 'flex flex-wrap items-center gap-x-5 gap-y-2.5'
          : 'flex flex-col gap-3',
        className,
      )}
      style={style}
    >
      {list && selectedCount != null && (
        <div className="mv3-bundle-summary">
          {ariaLabel}<span aria-live="polite">{selectedCount}</span>
        </div>
      )}
      <RadioGroupContext.Provider
        value={{
          value,
          disabled,
          variant,
          bundleLayout,
          onSelect: (option) => setValue(() => option),
          name,
        }}
      >
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
}

export interface MerachRadioProps extends MerachCommonProps {
  value: unknown;
  children?: ReactNode;
  /** Heading and trailing value for a bundle option. */
  tierLabel?: ReactNode;
  amount?: ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export const Radio: React.FC<MerachRadioProps> = ({ value, children, tierLabel, amount, ariaLabel, disabled = false, className, style }) => {
  const group = useContext(RadioGroupContext);
  if (!group) {
    throw new Error('[Merach UI] <Radio> must be used inside a <RadioGroup>.');
  }

  const isDisabled = disabled || group.disabled || value === undefined;
  const checked = value !== undefined && Object.is(group.value, value);
  const focus = 'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--foreground)]';
  const bundle = group.variant === 'bundle';
  const tier = bundle && group.bundleLayout === 'tiers';
  const input = (
    <input
      type="radio"
      name={group.name}
      className={bundle ? 'mv3-bundle-check' : 'peer sr-only'}
      aria-label={ariaLabel ?? (children == null && (typeof value === 'number' || typeof value === 'string') ? String(value) : undefined)}
      checked={checked}
      disabled={isDisabled}
      onChange={() => group.onSelect(value)}
    />
  );

  return (
    <label
      className={cn(
        tier ? 'mv3-bundle-tier' : bundle ? 'mv3-bundle-option' : 'inline-flex min-h-11 min-w-11 items-center gap-2',
        isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        className,
      )}
      style={style}
    >
      {!tier && input}
      {bundle ? (
        <>
          {tier && <span className="mv3-bundle-label">{input}{tierLabel}</span>}
          <span>{children}</span>
          {amount != null && <strong>{amount}</strong>}
        </>
      ) : group.variant === 'dot' ? (
        <span
          aria-hidden
          className={cn(
            'relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 bg-[var(--surface)] transition-colors duration-150',
            focus,
            checked
              ? 'border-[#0369A1] dark:border-[#14C3FF]'
              : 'border-[var(--muted)] hover:border-[var(--foreground)]',
            isDisabled && 'bg-[var(--default)]',
          )}
        >
          {checked && (
            <span className="h-2 w-2 rounded-full bg-[#0369A1] dark:bg-[#14C3FF] transition-transform duration-150" />
          )}
        </span>
      ) : (
        <span
          className={cn(
            'hero-pressable inline-flex h-8 items-center rounded-full px-4 text-[13px] font-medium transition-colors duration-150',
            focus,
            checked
              ? 'bg-[#101820] text-white dark:bg-[#FAFAFA] dark:text-[#101820]'
              : 'bg-[var(--default)] text-[var(--default-foreground)] hover:bg-[var(--default-hover)]',
            isDisabled && 'pointer-events-none',
          )}
        >
          {children}
        </span>
      )}
      {group.variant === 'dot' && (
        <span className="text-[14px] leading-none text-[var(--foreground)]">{children}</span>
      )}
    </label>
  );
};

Radio.displayName = 'Merach.Radio';
RadioGroup.displayName = 'Merach.RadioGroup';
