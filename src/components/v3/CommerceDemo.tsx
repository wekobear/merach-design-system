import { ChevronRight } from 'lucide-react';
import { BundlePicker, type MerachBundleOption } from '../merach-ui/BundlePicker';
import { Button } from '../merach-ui/Button';
import { ImageHotspots, type MerachHotspot } from '../merach-ui/ImageHotspots';
import { usePhone } from '../merach-ui/usePhone';
import { asset } from './shared';

const features: MerachHotspot[] = [
  {
    key: 'bearings', x: 39.58, y: 40.88, panelX: 41.66, panelY: 26.63,
    metric: '<42 dB Glide', title: 'Gym-Grade Fluidity',
    description: 'Aluminum pulleys and sealed bearings keep each repetition smooth and quiet.',
    image: asset('p16-spot-fluidity.jpg'), imageAlt: 'P16 bearings',
  },
  {
    key: 'arms', x: 71.8, y: 21, panelX: 55, panelY: 26.63,
    metric: '180° Dual Arc', title: 'Natural Biomechanics',
    description: 'Independent swivel arms follow the path of each movement.',
    image: asset('p16-spot-biomechanics.jpg'), imageAlt: 'P16 cable arm',
  },
  {
    key: 'bench', x: 56.3, y: 67.25, mobileX: 27, mobileY: 44.4, panelX: 55.16, panelY: 26.63,
    metric: '1,200 LB -Gauge Steel', title: 'Rock-Solid Safety',
    description: 'Dual independent swivel arms follow your natural joint path for safer, deeper muscle activation across 100+ exercises.',
    image: asset('v3/pulley.png'), imageAlt: 'P16 pulley arm',
  },
];

const space = { label: 'Space', value: 'Daily Cardio & Relief' };
const includes = { label: 'Includes', value: '2 Products + App' };

export function CommerceDemo({ onAdd, onDetail, onSelect }: {
  onSelect?: (id: string) => void;
  onAdd: (id: string, price: number) => void;
  onDetail: (title: string, description: string, image?: string) => void;
}) {
  const phone = usePhone();
  // The source frames intentionally repeat the three prices and the phone facts.
  const options: MerachBundleOption[] = ['Standard', 'Essential', 'Standard'].map((label, index) => ({
    key: String(index + 1), name: 'Corner Gym', label,
    ariaLabel: `Corner Gym option ${index + 1}, ${label}, $399`,
    price: 399, originalPrice: 498, savings: 'Save $99', discount: '20% OFF',
    image: asset('v3/corner-gym.png'), imageAlt: 'MERACH exercise bike in an apartment',
    facts: phone ? [space, space, space] : [space, includes, includes],
    items: ['P16 Smith Rack', 'S26 Aura Bike', 'Bench', 'Mat'],
  }));
  return (
    <>
      <section id="system" aria-label="Home fitness system">
        <ImageHotspots
          className="mv3-system-demo"
          src={asset('v3/system.png')}
          alt="Training with dumbbells and a connected treadmill at home"
          points={features}
          defaultValue="bench"
          mobileKey="bench"
        >
          <h2>One System.<br />Room to Grow Stronger</h2>
          <Button
            className="mv3-system-cta" variant="white" preset="app"
            iconRight={<ChevronRight strokeWidth={3} />}
            onClick={() => document.getElementById('bundle')?.scrollIntoView()}
          >
            Home Fitness Solution
          </Button>
        </ImageHotspots>
      </section>
      <div id="bundle" className="mv3-bundle-demo">
        <BundlePicker
          className="mv3-wrap"
          title="Corner Gym Bundle"
          subtitle="Starter Setup"
          ariaLabel="Corner Gym configuration"
          options={options}
          defaultValue="2"
          onChange={onSelect}
          onAdd={option => onAdd(option.key, option.price)}
          onDetail={option => onDetail(
            'Corner Gym Bundle — Starter Setup',
            `${option.items?.join(' + ')} · $${option.price.toFixed(2)}`,
            option.image,
          )}
        />
      </div>
    </>
  );
}
