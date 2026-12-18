import type { ReactNode } from 'react';
import { StoreAction, type MerachStoreNavItem } from './StoreHeader';
import { cn, type MerachCommonProps } from './utils';

export interface MerachStoreFooterGroup {
  title: string;
  items: MerachStoreNavItem[];
  /** Second column, e.g. for policies. */
  moreItems?: MerachStoreNavItem[];
}

export interface MerachStoreFooterProps extends MerachCommonProps {
  id?: string;
  support?: MerachStoreFooterGroup;
  policy?: MerachStoreFooterGroup;
  company?: MerachStoreFooterGroup;
  newsletterTitle?: ReactNode;
  /** Usually a SubscribeForm. */
  newsletter?: ReactNode;
  social?: MerachStoreNavItem[];
  region?: MerachStoreNavItem;
  downloads?: MerachStoreFooterGroup;
  downloadsId?: string;
  legal?: ReactNode;
  payments?: ReactNode;
}

function GroupLinks({ items }: { items: MerachStoreNavItem[] }) {
  return <ul>{items.map(item => <li key={item.label}><StoreAction item={item} /></li>)}</ul>;
}

function FooterNav({ group, className }: { group: MerachStoreFooterGroup; className: string }) {
  return (
    <nav className={className} aria-label={group.title}>
      <h2>{group.title}</h2>
      <div className={group.moreItems?.length ? 'mv3-footer-columns' : undefined}>
        <GroupLinks items={group.items} />
        {!!group.moreItems?.length && <GroupLinks items={group.moreItems} />}
      </div>
    </nav>
  );
}

export const StoreFooter: React.FC<MerachStoreFooterProps> = ({
  id, support, policy, company, newsletterTitle, newsletter, social, region,
  downloads, downloadsId, legal, payments, className, style,
}) => (
  <footer id={id} className={cn('mv3-store-footer', className)} style={style}>
    <div className="mv3-wrap">
      <div className="mv3-footer-main">
        {support && <FooterNav group={support} className="mv3-footer-support" />}
        {policy && <FooterNav group={policy} className="mv3-footer-policy" />}
        {company && <FooterNav group={company} className="mv3-footer-company" />}
        {(newsletter != null || !!social?.length) && (
          <div className="mv3-footer-news">
            {newsletterTitle != null && <h2>{newsletterTitle}</h2>}
            {newsletter}
            {!!social?.length && (
              <div className="mv3-footer-social">
                {social.map(item => <StoreAction key={item.label} item={item} />)}
              </div>
            )}
          </div>
        )}
        {region && <div className="mv3-footer-region"><StoreAction item={region} /></div>}
        {downloads && (
          <div className="mv3-footer-downloads" id={downloadsId}>
            <h2>{downloads.title}</h2>
            <GroupLinks items={downloads.items} />
            {!!downloads.moreItems?.length && <GroupLinks items={downloads.moreItems} />}
          </div>
        )}
      </div>
      {(legal != null || payments != null) && (
        <div className="mv3-footer-legal">
          <div>{legal}</div>
          {payments}
        </div>
      )}
    </div>
  </footer>
);

StoreFooter.displayName = 'Merach.StoreFooter';
