import { AwardStrip, type MerachBannerSlide } from '../merach-ui';
import { usePhone } from '../merach-ui/usePhone';
import { asset } from './shared';
import './mediaSamples.css';

export const slides: MerachBannerSlide[] = [
  { key: 'training', title: 'The Cross Training Series', description: 'the next era of fitness is here.',
    alt: 'Running on a treadmill at home beside a sleeping dog', src: asset('v3/cross-training.png'), crop: 'training' },
  { key: 'strength', title: 'Home Strength', description: 'One system. Room to grow stronger.',
    alt: 'Home strength training', src: asset('v3/home-gym.png') },
];

export function AwardsDemo() {
  const phone = usePhone();
  const items = [
    { key: 'idea', label: 'IDEA Award', icon: <span className="mv3-idea" /> },
    { key: 'red', label: 'Red Dot Design Award', icon: <span className="mv3-reddot" /> },
    { key: 'good', label: 'Good Design Award', icon: <span className={phone ? 'mv3-good mv3-good-phone' : 'mv3-good'} /> },
  ];
  return <AwardStrip className="mv3-sample-awards" ariaLabel="Design awards" items={phone ? items : [...items.slice(1), items[0]]} />;
}
