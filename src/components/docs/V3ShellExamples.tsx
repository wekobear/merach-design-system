import { useId, useState } from 'react';
import { ShoppingBag, UserRound } from 'lucide-react';
import { StoreFooter, StoreHeader, SubscribeForm } from '../merach-ui';
import { usePhone } from '../merach-ui/usePhone';
import { asset } from '../v3/shared';
import './v3-shell-examples.css';

export function ShellExample({ entry }: { entry: 'StoreHeader' | 'StoreFooter' }) {
  const phone = usePhone();
  const home = '#' + useId();
  const [message, setMessage] = useState('');
  const choose = (label: string) => () => setMessage(`已选择 ${label}，仅在本地演示。`);
  const item = (label: string) => ({ label, onSelect: choose(label) });
  const header = entry === 'StoreHeader';
  return (
    <div className="mv3-shell-example" onClick={event => {
      // Keep the wordmark and announcement links local to this example.
      if (event.target instanceof Element && event.target.closest('a')?.hash === home) {
        event.preventDefault();
        choose(event.target.closest('.mv3-announcement') ? 'Sale' : 'MERACH')();
      }
    }}>
      {header ? (
        <StoreHeader
          homeHref={home}
          logo={<img alt="MERACH" src={asset(phone ? 'v3/fa70f49afa76af6d.svg' : 'v3/e7f9751716704fc2.svg')} />}
          announcement="MERACH Spring Forward Sale!"
          announcementHref={home}
          items={['Sale', 'Shop', 'Support'].map(item)}
          searchItems={[item('Rowing Machine'), item('Exercise Bike')]}
          account={{ label: 'Account', icon: <UserRound />, onClick: choose('Account') }}
          bag={{ label: 'Shopping bag', icon: <ShoppingBag />, count: 1, onClick: choose('Shopping bag') }}
        />
      ) : (
        <StoreFooter
          support={{ title: 'Support', items: [item('FAQ'), item('Contact us')] }}
          company={{ title: 'Company', items: [item('About us'), item('Merach App')] }}
          newsletterTitle="Subscribe"
          newsletter={
            <SubscribeForm
              description="本地演示，不会发送或保存邮箱。"
              onChange={() => setMessage('')}
              onSubscribe={() => setMessage('邮箱格式校验通过，未提交订阅。')}
            />
          }
          downloads={{
            title: 'Get the Merach App',
            items: [
              { ...item('App Store'), icon: <img src={asset('v3/app-store.png')} alt="" /> },
              { ...item('Google Play'), icon: <img src={asset('v3/google-play.png')} alt="" /> },
            ],
          }}
          legal="© 2026 MERACH"
        />
      )}
      <p role="status" className="mv3-doc-note">
        {message || (header ? '可试着搜索 Bike，或点击导航与购物袋查看反馈。' : '点击页脚链接或下载按钮可查看本地反馈。')}
      </p>
    </div>
  );
}
