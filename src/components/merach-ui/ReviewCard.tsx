import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import { Rate } from './Rate';
import { cn, type MerachCommonProps } from './utils';

export interface MerachReviewCardProps extends MerachCommonProps {
  author: string;
  avatar?: string;
  src: string;
  alt?: string;
  rating?: number;
  /** Label for the review action. */
  ariaLabel: string;
  onOpen: () => void;
  /** Separate from the review trigger. Typically a compact ProductCard. */
  product?: ReactNode;
}

export function ReviewCard({
  author, avatar, src, alt = '', rating, ariaLabel, onOpen, product, className, style,
}: MerachReviewCardProps) {
  return (
    <article className={cn('mv3-review', className)} style={style}>
      <img className="mv3-review-portrait" src={src} alt={alt} loading="lazy" />
      <div className="mv3-review-author">
        <Avatar preset="review" src={avatar} name={author} alt="" />
        <div>
          <h3>{author}</h3>
          {rating !== undefined && <Rate preset="review" value={rating} />}
        </div>
      </div>
      <button type="button" className="mv3-review-story" aria-label={ariaLabel} onClick={onOpen}>
        <span aria-hidden />
      </button>
      {product && <div className="mv3-review-product">{product}</div>}
    </article>
  );
}
