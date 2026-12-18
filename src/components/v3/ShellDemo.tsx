import { useState } from 'react';
import { StoreHeader, type MerachStoreNavItem } from '../merach-ui/StoreHeader';
import { StoreFooter } from '../merach-ui/StoreFooter';
import { SubscribeForm } from '../merach-ui/SubscribeForm';
import { usePhone } from '../merach-ui/usePhone';
import { categories } from './CardsDemo';
import { asset } from './shared';

interface ShellProps {
  onNotify: (message: string) => void;
}

interface HeaderDemoProps extends ShellProps {
  count: number;
  onBag: () => void;
  onCategory: (key: string) => void;
  onDetail?: (title: string, description: string, image?: string) => void;
}

export function HeaderDemo({ count, onBag, onNotify, onCategory, onDetail }: HeaderDemoProps) {
  const phone = usePhone();
  const [initialCount] = useState(count);
  const equipment = () => onCategory('equipment');
  const goals = () => onCategory('goal');
  const apps = { label: 'Smart Connectivity', href: '#smart-connectivity' };
  const support = { label: 'Support', href: '#footer' };
  const searchItems = categories.map(({ equipment: label, goal, photo }) => ({
    label, keywords: goal,
    onSelect: () => onDetail ? onDetail(label, goal, asset(photo)) : onNotify(label),
  }));
  return (
    <StoreHeader
      overlay homeHref="#hero" searchTitle="Search MERACH"
      logo={<img src={phone ? asset('v3/fa70f49afa76af6d.svg') : asset('v3/e7f9751716704fc2.svg')} alt="MERACH" />}
      announcementHref="#bundle"
      announcement={phone ? (
        <>
          <img alt="" src={asset('v3/2c326224c3df07c4.png')} />
          <span>🎄The Christmas sale is here! Save on gifts they'll love.💗 | <span>Shop Now &gt;&gt;</span></span>
        </>
      ) : 'MERACH Spring Forward Sale!'}
      items={[
        { label: 'Sale', href: '#bundle' },
        { label: 'ShopType', href: '#categories', onSelect: equipment },
        { label: 'ShopGoal', href: '#categories', onSelect: goals },
        { label: 'APPS', href: apps.href },
        support,
      ]}
      menuItems={[
        { label: 'Shop by equipment', href: '#categories', onSelect: equipment },
        { label: 'Home Fitness Solution', href: '#system' },
        { label: 'Corner Gym Bundle', href: '#bundle' },
        { label: 'Equipment for Moments In Your Day', href: '#moments' },
        apps, { label: 'Group Discount', href: '#group-discount' }, support,
      ]}
      searchItems={searchItems}
      menuIcon={<img alt="" src={asset('v3/579f126e6ddab28d.svg')} />}
      searchIcon={<img alt="" src={phone ? asset('v3/4dc4a72fe1cd91d6.svg') : asset('v3/a4ec32c00ab708c6.svg')} />}
      region={{
        label: 'Choose region', icon: <img alt="" className="mv3-region-icon" src={asset('v3/region-de.png')} />,
        onClick: () => onDetail ? onDetail('Store region', 'Germany · Preview only') : onNotify('Germany · Preview only'),
      }}
      account={{
        label: 'Account', icon: <img alt="" src={phone ? asset('v3/aa46be719503b6f0.svg') : asset('v3/b33e844c45fb1064.svg')} />,
        onClick: () => onDetail ? onDetail('Global Elite Membership', 'Preview only. No account was created.') : onNotify('Account · Preview only'),
      }}
      bag={{
        label: 'Shopping bag', icon: <img alt="" src={phone ? asset('v3/63eb0981e426f5af.svg') : asset('v3/e2caa61c43c54b70.svg')} />,
        onClick: onBag, count: phone || count !== initialCount ? count : undefined,
      }}
    />
  );
}

function PaymentMarks() {
  const phone = usePhone();
  return (
    <div className="mv3-payment-marks" role="img"
      aria-label="Apple Pay, American Express, Discover, JCB, Maestro, Mastercard, PayPal, Visa and Klarna">
      <span className="mv3-pay-apple">
        <img alt="" src={asset('v3/d3aa92c6f5176741.svg')} />
        <img alt="" src={phone ? asset('v3/db195a85cac528f0.svg') : asset('v3/5e11268731062e4a.svg')} />
        <img alt="" src={phone ? asset('v3/a8ef44399954db3c.svg') : asset('v3/c4988e665677602a.svg')} />
        <img alt="" src={phone ? asset('v3/0bb609450cb0e57a.svg') : asset('v3/adca1bc5080c59d9.svg')} />
      </span>
      <img alt="" src={phone ? asset('v3/8fc8581ad8a6c7b6.svg') : asset('v3/d7d47d5cff3a6d31.svg')} />
      <img alt="" src={phone ? asset('v3/0427adabb91ee77d.svg') : asset('v3/8e823710ace6de38.svg')} />
      <span className="mv3-pay-jcb">
        <img alt="" src={phone ? asset('v3/b68f24c6cbd8bf0e.svg') : asset('v3/9e0fe686c433dcd0.svg')} />
        <img alt="" src={phone ? asset('v3/e8f24346fb185272.svg') : asset('v3/c64f738d668e5aad.svg')} />
      </span>
      <img alt="" src={phone ? asset('v3/9759102c537f4587.svg') : asset('v3/c3992978a84f07c9.svg')} />
      <img alt="" src={phone ? asset('v3/27ea710eae70b845.svg') : asset('v3/184089f77d932fd6.svg')} />
      <img alt="" src={phone ? asset('v3/bb14a0d8afc417aa.svg') : asset('v3/4ef99b9aae28a896.svg')} />
      <img alt="" src={phone ? asset('v3/bca6ebf154775cf3.svg') : asset('v3/7d453bb19a36471d.svg')} />
      <img alt="" src={asset('v3/b9bc4195e6c116ec.png')} />
    </div>
  );
}

export function FooterDemo({ onNotify }: ShellProps) {
  const phone = usePhone();
  const preview = (label: string): MerachStoreNavItem => ({
    label, onSelect: () => onNotify(label + ' · Preview only'),
  });
  const badge = (label: string, src: string): MerachStoreNavItem => ({
    ...preview(label), icon: <img alt="" loading="lazy" src={src} />,
  });
  return (
    <StoreFooter
      id="footer"
      support={{
        title: 'Support',
        items: ['Get a 2-year warranty', 'Assembly Guides', 'Track your order', 'Contact us', 'FAQ', 'Payment Info'].map(preview),
      }}
      policy={{
        title: 'Policy',
        items: ['Shipping', 'Return & Refund', 'Warranty', 'Privacy Policy', 'Terms of Service'].map(preview),
        moreItems: ['Accessibility', 'Cookie Settings', 'CCPA Access & Deletion Request Form', 'INTELLECTUAL PROPERTY RIGHTS'].map(preview),
      }}
      company={{
        title: 'Company',
        items: [
          { label: 'About us', href: '#brand' }, preview('Affiliate Program'),
          { label: 'Special Group Discounts & Offers', href: '#group-discount' },
          { label: 'Merach APP', href: '#smart-connectivity' },
        ],
      }}
      newsletterTitle="Subscribe"
      newsletter={
        <SubscribeForm
          description="Preview only. Your email will not be submitted or saved."
          onSubscribe={() => onNotify('Preview only · No email was submitted.')}
        />
      }
      social={[
        badge('Facebook', phone ? asset('v3/ca30168fce0c52cb.svg') : asset('v3/c6cf73ab51e960ea.svg')),
        badge('Instagram', phone ? asset('v3/d7f0309d4a8364b9.svg') : asset('v3/1cfda2fb3413ad5b.svg')),
        badge('YouTube', phone ? asset('v3/c2fa08b780cbe1ea.svg') : asset('v3/15abb74b1c13a17c.svg')),
        badge('TikTok', phone ? asset('v3/d08b62dc8950f010.svg') : asset('v3/bec996635ff0f511.svg')),
        badge('X', phone ? asset('v3/fe1c54fa519d8a07.svg') : asset('v3/106d58f0e252c9ab.svg')),
        badge('Pinterest', phone ? asset('v3/16645e699c7f9808.svg') : asset('v3/6cb2eeadc4173157.svg')),
        badge('LinkedIn', phone ? asset('v3/a44011d30de2d458.svg') : asset('v3/5cee0d406756bc82.svg')),
      ]}
      region={{
        ...preview('Canada'),
        icon: <>More Store: <img alt="" loading="lazy" src={asset('v3/7efd25cfd361f919.svg')} /> CA</>,
      }}
      downloadsId="downloads"
      downloads={{
        title: 'Get the Merach App',
        items: [badge('App Store', asset('v3/app-store.png')), badge('Google Play', asset('v3/google-play.png'))],
      }}
      legal="© 2026 MERACH. MERACH, LLC, 10785 W. Twain Ave, Las Vegas, Nevada. VAT No. S00370738"
      payments={<PaymentMarks />}
    />
  );
}
