import { useId, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn, useControllableState, type MerachSize } from './utils';

/* Standard field, pill and opt-in homepage newsletter styling share the same input behavior. */

export type MerachInputShape = 'default' | 'pill';
export type MerachInputStatus = 'default' | 'error' | 'success';

export interface MerachInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'onChange'> {
  value?: string;
  /** @default "" */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default "md" */
  size?: MerachSize;
  /**
   * `default` = 4px standalone control, 8px inside Form; `pill` = 200px capsule.
   * @default "default"
   */
  shape?: MerachInputShape;
  /** Homepage V3 email field. Overrides size and shape, without changing input type or validation. */
  preset?: 'subscribe';
  /**
   * Show a clear glyph when there is content.
   * @default false
   */
  clearable?: boolean;
  maxLength?: number;
  /**
   * Renders `n/maxLength` counter (requires maxLength).
   * @default false
   */
  showCount?: boolean;
  label?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  /** @default "default" */
  status?: MerachInputStatus;
  helperText?: string;
  /** @default false */
  disabled?: boolean;
  /** @default false */
  readOnly?: boolean;
  /** Applied to the field wrapper. */
  className?: string;
  /** Native input styles, applied to the input element. */
  style?: InputHTMLAttributes<HTMLInputElement>['style'];
}

const SIZE_CLASSES: Record<MerachSize, string> = {
  sm: 'h-9 text-[13px]',
  md: 'h-10 text-[14px]',
  lg: 'h-11 text-[15px]',
};

const STATUS_RING = {
  default: 'border-[var(--merach-gray-3)] hover:border-black/22 dark:hover:border-white/30 focus-within:border-[#14C3FF] focus-within:ring-2 focus-within:ring-[#14C3FF]/20',
  error: 'border-[#D32F2F] focus-within:border-[#D32F2F] focus-within:ring-2 focus-within:ring-[#D32F2F]/20 dark:border-[#FF7049] dark:focus-within:ring-[#FF7049]/25',
  success: 'border-[#08D994] focus-within:border-[#08D994] focus-within:ring-2 focus-within:ring-[#08D994]/25',
} as const;

export const Input: React.FC<MerachInputProps> = ({
  value: valueProp,
  defaultValue = '',
  onChange,
  size = 'md',
  shape = 'default',
  preset,
  clearable = false,
  maxLength,
  showCount = false,
  label,
  prefix,
  suffix,
  status = 'default',
  helperText,
  disabled = false,
  readOnly = false,
  className,
  id,
  type,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...rest
}) => {
  const [value, setValue] = useControllableState<string>({
    value: valueProp,
    defaultValue,
    finalValue: '',
    onChange,
  });

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${generatedId}-helper`;
  const countId = `${generatedId}-count`;
  const inputRef = useRef<HTMLInputElement>(null);
  const showLength = showCount && maxLength !== undefined;
  const description = [describedBy, helperText && helperId, showLength && countId].filter(Boolean).join(' ') || undefined;
  const isFile = type === 'file';
  const canClear = clearable && !disabled && !readOnly && value.length > 0;
  const subscribe = preset === 'subscribe';
  // A plain subscription input owns the border. With icons or a clear action
  // the whole row shares that border and its focus ring instead.
  const grouped = Boolean(prefix || suffix || canClear);
  const subscribeField = subscribe && cn('mv3-input-subscribe', status !== 'default' && STATUS_RING[status]);
  const helperTone =
    status === 'error'
      ? 'text-[#B93812] dark:text-[#FF7049]'
      : status === 'success'
        ? 'text-[#066A50] dark:text-[#08D994]'
        : 'text-[var(--muted)]';

  return (
    <div className={cn('w-full', subscribe && 'mv3-input', className)}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-[13px] font-medium text-[var(--foreground)]">
          {label}
        </label>
      )}
      <div
        className={cn(
          'flex w-full items-center gap-2 transition-[border-color,box-shadow,background-color] duration-200',
          subscribe ? grouped && subscribeField : cn(
            'border',
            shape === 'pill'
              ? 'rounded-[200px] bg-[var(--merach-gray-1)] px-4'
              : 'rounded-[var(--field-radius)] bg-[var(--surface)] px-3',
            STATUS_RING[status],
            readOnly && 'bg-[var(--default)]',
          ),
          disabled && 'cursor-not-allowed opacity-40',
        )}
      >
        {prefix && (
          <span className="flex shrink-0 items-center text-[var(--muted)]" aria-hidden>
            {prefix}
          </span>
        )}
        <input
          {...rest}
          ref={inputRef}
          id={inputId}
          type={type}
          aria-invalid={invalid ?? (status === 'error' || undefined)}
          aria-describedby={description}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          value={isFile ? undefined : value}
          onChange={(e) => setValue(e.target.value)}
          className={cn(
            'w-full min-w-0 flex-1 bg-transparent outline-none',
            subscribe ? (grouped ? 'mv3-input-inner' : subscribeField) : cn(
              'text-[var(--foreground)] placeholder:text-[var(--muted)]',
              SIZE_CLASSES[size],
            ),
          )}
        />
        {canClear && (
          <button
            type="button"
            aria-label="清空输入"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (isFile && inputRef.current) inputRef.current.value = '';
              setValue('');
              inputRef.current?.focus();
            }}
            className="hero-pressable flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--default)] text-[var(--muted)] hover:bg-[var(--default-hover)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            <X className="h-3 w-3" />
          </button>
        )}
        {suffix && (
          <span className="flex shrink-0 items-center text-[var(--muted)]" aria-hidden>
            {suffix}
          </span>
        )}
      </div>
      {(helperText || showLength) && (
        <div className="mt-1.5 flex items-center justify-between gap-3">
          {helperText && <span id={helperId} className={cn('text-[12px] leading-snug', helperTone)}>{helperText}</span>}
          {showLength && (
            <span id={countId} className="ml-auto shrink-0 text-[12px] tabular-nums text-[var(--muted)]">
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

Input.displayName = 'Merach.Input';
