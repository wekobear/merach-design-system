import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { cn } from './utils';

/* Anchor with a dedicated brand text color for each theme. */

export type MerachLinkVariant = 'default' | 'brand' | 'quiet';

export interface MerachLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> {
  /** An app download CTA or a content-sized, inset-outlined hero anchor. */
  preset?: 'app' | 'hero';
  /** @default "default" */
  variant?: MerachLinkVariant;
  /**
   * Reserve a 44px target for a standalone text action. Omit for links in prose.
   * @default false
   */
  standalone?: boolean;
  /**
   * Show persistent underline (default: always for default, on hover or focus for brand and quiet).
   * @default true for the default variant, otherwise false
   */
  underline?: boolean;
  /**
   * Appends the external-link glyph and opens in a new tab.
   * @default false
   */
  external?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const textLink = 'font-medium text-[var(--merach-primary-text)] decoration-current decoration-1 underline-offset-4 hover:text-[var(--merach-link-hover)]';
const VARIANT_CLASSES = {
  default: textLink,
  brand: textLink,
  quiet:
    'font-medium text-[var(--merach-gray-7)] underline-offset-4 hover:text-[var(--foreground)]',
} as const;

export const Link: React.FC<MerachLinkProps> = ({
  preset,
  variant = 'default',
  standalone = false,
  underline,
  external = false,
  children,
  className,
  style,
  rel,
  target,
  ...rest
}) => {
  return (
    <a
      target={external ? '_blank' : target}
      rel={external ? [...new Set([...(rel?.split(/\s+/).filter(Boolean) ?? []), 'noopener', 'noreferrer'])].join(' ') : rel}
      className={preset ? cn('mv3-cta', preset === 'app' ? 'mv3-cta-app' : 'mv3-link-hero', underline && 'underline', className) : cn(
        'inline-flex cursor-pointer items-center gap-1 tracking-[-0.02em] motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14C3FF]',
        VARIANT_CLASSES[variant],
        standalone && 'min-h-[var(--merach-v3-hit)] min-w-[var(--merach-v3-hit)] justify-center',
        (underline ?? variant === 'default') ? 'underline' : 'hover:underline focus-visible:underline',
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
      {preset === 'app'
        ? <ChevronRight aria-hidden size={24} strokeWidth={2.5} />
        : external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />}
    </a>
  );
};

Link.displayName = 'Merach.Link';
