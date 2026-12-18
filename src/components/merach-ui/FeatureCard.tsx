import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { cn, type MerachCommonProps } from './utils';

export type MerachFeatureCardVariant = 'category' | 'scene' | 'discount' | 'guide';

export interface MerachFeatureCardProps extends MerachCommonProps {
  variant: MerachFeatureCardVariant;
  title: string;
  src: string;
  alt?: string;
  /** Additional, non-interactive copy for guide and scene cards. */
  description?: ReactNode;
  /** Visible CTA on a scene card. Defaults to its title. */
  actionText?: string;
  ariaLabel?: string;
  onClick: () => void;
}

/** Only scene cards have an inset action. The other variants use Card's single full-size button. */
export function FeatureCard({
  variant, title, src, alt = '', description, actionText, ariaLabel, onClick, className, style,
}: MerachFeatureCardProps) {
  const scene = variant === 'scene';
  const arrow = <ChevronRight aria-hidden size={24} strokeWidth={2.5} />;
  return (
    <Card
      padded={false}
      className={cn('mv3-feature', 'mv3-feature-' + variant, className)}
      style={style}
      onClick={scene ? undefined : onClick}
      ariaLabel={ariaLabel ?? title}
    >
      <div className="mv3-feature-media">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      <div className="mv3-feature-copy">
        <h3>{title}</h3>
        {(scene || variant === 'guide') && description && <p>{description}</p>}
        {scene ? (
          <Button
            variant="white"
            preset="scene"
            aria-label={ariaLabel}
            onClick={onClick}
            iconRight={arrow}
          >
            {actionText ?? title}
          </Button>
        ) : (
          <span className="mv3-feature-arrow" aria-hidden>{arrow}</span>
        )}
      </div>
    </Card>
  );
}
