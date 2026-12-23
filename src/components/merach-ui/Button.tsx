import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn, type MerachSize } from './utils';

/* The regular md button follows the viewport. Named presets follow their own HTML measurements. */

export type MerachButtonVariant =
  | 'primary'
  | 'brand'
  | 'white'
  | 'outline-white'
  | 'secondary'
  | 'soft'
  | 'outline'
  | 'ghost'
  | 'danger';

export type MerachButtonPreset = 'hero' | 'bundle' | 'brand' | 'scene' | 'app' | 'subscribe' | 'dialog' | 'nav';
export type MerachButtonShape = 'default' | 'pill' | 'rounded';
export type MerachButtonType = NonNullable<ButtonHTMLAttributes<HTMLButtonElement>['type']>;

export interface MerachButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  /** V3 layout preset. Hero is 140px wide (120px on phones) unless block is set. */
  preset?: MerachButtonPreset;
  /** Storefront primary is black on both themes. Use brand for the blue alternative. */
  variant?: MerachButtonVariant;
  /** @default "md" */
  size?: MerachSize;
  /**
   * `default` follows the size and viewport. `rounded` keeps 4px, `pill` keeps 200px.
   * @default "default"
   */
  shape?: MerachButtonShape;
  /** @default "button" */
  type?: MerachButtonType;
  /**
   * Shows an inline spinner and blocks interaction.
   * @default false
   */
  loading?: boolean;
  /** @default false */
  disabled?: boolean;
  /**
   * Stretch to the full width of the container.
   * @default false
   */
  block?: boolean;
  /** Leading icon (ignored while loading). */
  icon?: ReactNode;
  /** Trailing icon. */
  iconRight?: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const SIZE_CLASSES: Record<MerachSize, string> = {
  sm: 'merach-button-sm min-h-8 gap-2 px-4 py-1 text-[13px] leading-4',
  md: 'merach-button-md gap-2 whitespace-normal [overflow-wrap:anywhere]',
  lg: 'min-h-12 gap-2 px-7 py-3 text-[15px] leading-5',
};

const ICON_SIZE: Record<MerachSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-[18px] w-[18px]',
};

const VARIANT_CLASSES: Record<MerachButtonVariant, string> = {
  // 官网标准实心黑 (.btn-dark) — 暗色模式反白
  primary:
    'border-transparent bg-black text-white hover:bg-[#333] dark:bg-white dark:text-black dark:hover:bg-[var(--merach-button-hover-white)]',
  // 星河蓝品牌转化 — WCAG AAA 10.3:1（纯黑文字），严格遵守 ≤6% 占比
  brand:
    'border-transparent bg-[var(--merach-primary)] text-black hover:opacity-[0.88]',
  // 深色 Hero/Banner 实心白 (.btn-white)
  white:
    'border-transparent bg-white text-black hover:bg-[var(--merach-button-hover-white)]',
  // 深色 Hero/Banner 透明白描边 (.btn-outline-white)
  'outline-white':
    'border-white bg-transparent text-white backdrop-blur-[2px] hover:bg-white/12',
  secondary:
    'border-transparent bg-[var(--default)] text-[var(--default-foreground)] hover:bg-[var(--default-hover)]',
  soft:
    'border-transparent bg-[#14C3FF]/12 text-[#006B99] hover:bg-[#14C3FF]/20 dark:text-[#14C3FF]',
  outline:
    'border-[var(--merach-gray-3)] bg-transparent text-[var(--foreground)] hover:border-black/45 hover:bg-black/[0.03] dark:hover:border-white/40 dark:hover:bg-white/[0.06]',
  ghost:
    'border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--default)]',
  // WCAG AA 4.98:1 警示红 (#D32F2F + 纯白文字)
  danger:
    'border-transparent bg-[#D32F2F] text-white hover:opacity-[0.90]',
};

export const Button: React.FC<MerachButtonProps> = ({
  preset,
  variant = preset === 'nav' ? 'ghost' : 'primary',
  size = 'md',
  shape = 'default',
  loading = false,
  disabled = false,
  block = false,
  icon,
  iconRight,
  children,
  className,
  style,
  type = 'button',
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-v3-tone={preset ? variant : undefined}
      className={cn(
        'relative select-none items-center justify-center border',
        !preset && size !== 'md' && 'whitespace-nowrap font-medium tracking-[-0.02em]',
        'transition-[opacity,background-color,border-color,transform] duration-200 ease-out',
        (!preset || (variant !== 'primary' && variant !== 'white')) && 'active:scale-[0.98]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14C3FF]',
        preset === 'nav' ? 'mv3-store-tool' : preset ? 'mv3-cta mv3-cta-' + preset : SIZE_CLASSES[size],
        !preset && (shape === 'pill' ? 'rounded-[var(--merach-radius-pill)]'
          : size === 'md' && shape === 'default' ? 'rounded-[var(--merach-button-radius)]'
          : 'rounded-[var(--merach-radius-control)]'),
        VARIANT_CLASSES[variant],
        block ? 'flex w-full' : 'inline-flex',
        isDisabled && 'pointer-events-none cursor-not-allowed opacity-40',
        className,
      )}
      style={style}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className={cn('motion-safe:animate-spin', ICON_SIZE[size])} aria-hidden />
      ) : (
        icon && (
          <span className={cn('inline-flex items-center', ICON_SIZE[size])} aria-hidden>
            {icon}
          </span>
        )
      )}
      {preset && typeof children === 'string' ? <span className="mv3-label">{children}</span> : children}
      {!loading && iconRight && (
        <span className={cn('inline-flex items-center', ICON_SIZE[size])} aria-hidden>
          {iconRight}
        </span>
      )}
    </button>
  );
};

Button.displayName = 'Merach.Button';
