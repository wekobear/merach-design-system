import { useState } from 'react';
import { BundlePicker, ImageHotspots, type MerachBundleOption, type MerachHotspot } from '../merach-ui';
import { asset } from '../v3/shared';
import { useExamplePhone } from './ExampleViewport';
import './v3-commerce-examples.css';

const points: MerachHotspot[] = [
  { key: 'weights', x: 36, y: 42, title: '自由力量训练', description: '用哑铃练习划船，锻炼背部肌群。' },
  { key: 'display', x: 70, y: 36, title: '训练屏幕', description: '跟随屏幕上的课程安排训练节奏。' },
  { key: 'bench', x: 53, y: 64, title: '训练凳', description: '训练凳为单臂划船提供支撑。' },
];

const options: MerachBundleOption[] = [
  {
    key: 'basic', label: 'Basic', name: '力量', price: 299,
    image: asset('v3/system.png'), imageAlt: '居家哑铃训练', items: ['哑铃', '训练凳'],
  },
  {
    key: 'essential', label: 'Essential', name: '综合', price: 399, originalPrice: 498, savings: 'Save $99', discount: '20% OFF',
    image: asset('v3/corner-gym.png'), imageAlt: '居家骑行训练', items: ['S26 Aura Bike', '训练凳', '地垫'],
  },
  {
    key: 'plus', label: 'Plus', name: '进阶', price: 499, originalPrice: 599, savings: 'Save $100',
    image: asset('v3/home-gym.png'), imageAlt: '家庭综合训练架', items: ['P16 Smith Rack', '训练凳', '地垫'],
  },
];

function BundleExample() {
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);
  return (
    <>
      <BundlePicker
        title="Corner Gym Bundle" options={options} defaultValue="essential"
        detailText="查看详情" addText="模拟加购"
        onChange={() => setMessage('')}
        onDetail={item => setMessage(`${item.label} · $${item.price} · ${item.items?.join('、')}`)}
        onAdd={item => {
          setCount(count + 1);
          setMessage(`已选择 ${item.label}，模拟购物袋共 ${count + 1} 件。`);
        }}
      />
      <p role="status">{message || '切换套餐可查看图片、价格和清单变化。'} 仅用示例数据，不会下单。</p>
    </>
  );
}

export function CommerceExample({ entry }: { entry: 'ImageHotspots' | 'BundlePicker' }) {
  const phone = useExamplePhone();
  return (
    <div className="mv3-commerce-example">
      {entry === 'BundlePicker' ? <BundleExample /> : (
        <>
          <ImageHotspots
            key={String(phone)}
            src={asset('v3/system.png')} alt="家庭训练空间中的哑铃、屏幕和训练凳"
            points={phone ? points.slice(-1) : points} defaultValue="bench"
          />
          <p>{phone ? '手机仅显示训练凳热点。' : '点击热点切换说明。'}再次点击或按 Esc 收起。</p>
        </>
      )}
    </div>
  );
}
