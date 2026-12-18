import { useState } from 'react';
import {
  BenefitCard, CardRail, FeatureCard, ProductCard, ReviewCard, Tabs, type MerachFeatureCardVariant,
} from '../merach-ui';
import { asset } from '../v3/shared';
import { useExamplePhone } from './ExampleViewport';

type Entry = 'FeatureCard' | 'ReviewCard' | 'BenefitCard' | 'ProductCard' | 'CardRail';

const features: {
  key: MerachFeatureCardVariant; label: string; title: string; image: string;
  description?: string; phone: number; desktop: number;
}[] = [
  { key: 'category', label: '分类', title: 'Full-Body Rowing', image: 'v3/rowing.png', phone: 183, desktop: 272 },
  { key: 'scene', label: '场景', title: 'Living Room Studio', image: 'v3/lake-rowing.jpg', phone: 320, desktop: 466,
    description: 'Furniture-grade wood and sleek matte steel crafted for modern interiors.' },
  { key: 'discount', label: '优惠', title: 'Minute Workouts', image: 'v3/group-firefighter.png', phone: 350, desktop: 796 },
  { key: 'guide', label: '指南', title: 'Find the Right Equipment', image: 'blog-3.png', phone: 344, desktop: 345,
    description: 'MERACH T12 Treadmill · Auto-Incline Cushioned Folding' },
];

const reviews = [
  { author: 'Liam Wilson', id: 'liam', title: 'MERACH T12 Treadmill', subtitle: 'Auto-Incline Cushioned Folding', image: 'cat-treadmills.png' },
  { author: 'Sophia Harris', id: 'sophia', title: 'NovaRow 950 Water Rower', subtitle: 'Natural Water Resistance', image: 'cat-rowers.png' },
  { author: 'Ethan Carter', id: 'ethan', title: 'NovaRow 950 Water Rower', subtitle: 'Natural Water Resistance', image: 'cat-rowers.png' },
];

export function CardExample({ entry }: { entry: Entry }) {
  const phone = useExamplePhone();
  const [variant, setVariant] = useState('category');
  const [message, setMessage] = useState('');
  const feature = features.find(item => item.key === variant)!;
  const product = ({ title, subtitle, image }: typeof reviews[number]) => (
    <ProductCard variant="compact" title={title} subtitle={subtitle} detailText="Learn More"
      image={<img src={asset(image)} alt="" />} onDetail={() => setMessage('商品详情 · ' + title)} />
  );
  const review = (item: typeof reviews[number]) => (
    <ReviewCard key={item.id} author={item.author} rating={5}
      src={asset('review-' + item.id + '-bg.png')} avatar={asset('review-' + item.id + '-avatar.png')}
      ariaLabel={'查看评价 · ' + item.author} product={product(item)}
      onOpen={() => setMessage('查看评价 · ' + item.author)} />
  );
  return (
    <div className="grid min-w-0 justify-items-center gap-4">
      {entry === 'FeatureCard' && (
        <>
          <Tabs variant="segmented" ariaLabel="图文卡类型" items={features} value={variant}
            onChange={key => { setVariant(key); setMessage(''); }} />
          <FeatureCard variant={feature.key} title={feature.title} src={asset(feature.image)}
            description={feature.description} actionText="Learn More"
            style={{ width: '100%', maxWidth: phone ? feature.phone : feature.desktop }}
            onClick={() => setMessage(feature.label + ' · ' + feature.title)} />
        </>
      )}
      {entry === 'BenefitCard' && (
        <BenefitCard title="Global Elite Membership" style={{ width: '100%', maxWidth: phone ? 358 : 278 }}
          description="Become a member to earn EcoCredits and exclusive rewards every time you shop."
          icon={<img src={asset(phone ? 'v3/6675006421f675be.svg' : 'v3/b579eed215519844.svg')} alt="" />}
          onClick={() => setMessage('会员权益 · Global Elite Membership')} />
      )}
      {entry === 'ProductCard' && <div className="w-full" style={{ maxWidth: phone ? 261 : 310 }}>{product(reviews[0])}</div>}
      {entry === 'ReviewCard' && <div className="w-full" style={{ maxWidth: phone ? 285 : 350 }}>{review(reviews[0])}</div>}
      {entry === 'CardRail' && (
        <CardRail layout="review" ariaLabel="评价列表" className="w-full [--merach-v3-gutter:0px]"
          style={{ maxWidth: phone ? 358 : '100%' }} onPageChange={index => setMessage('评价列表 · 第 ' + (index + 1) + ' 页')}>
          {reviews.map(review)}
        </CardRail>
      )}
      <output className="text-sm text-[var(--muted)]">
        {message || (entry === 'CardRail' ? '横向滚动或用 Tab 键浏览评价和商品。' : '点击卡片或按钮查看本地操作反馈。')}
      </output>
    </div>
  );
}
