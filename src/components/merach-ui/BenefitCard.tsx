import type { ReactNode } from 'react';
import { Card } from './Card';
import { cn, type MerachCommonProps } from './utils';

export interface MerachBenefitCardProps extends MerachCommonProps {
  /** A decorative icon, e.g. a responsive picture or a currentColor SVG. */
  icon: ReactNode;
  title: string;
  description: string;
  ariaLabel?: string;
  onClick?: () => void;
}

export function BenefitCard({
  icon, title, description, ariaLabel, onClick, className, style,
}: MerachBenefitCardProps) {
  return (
    <Card
      padded={false}
      className={cn('mv3-benefit', className)}
      style={style}
      onClick={onClick}
      ariaLabel={ariaLabel ?? title}
    >
      <div className="mv3-benefit-icon" aria-hidden>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Card>
  );
}
