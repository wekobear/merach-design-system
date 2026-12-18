import { useEffect, useState } from 'react';
import { Link } from '../merach-ui/Link';
import { Button, Dialog, InputNumber, MediaBanner, Toast } from '../merach-ui';
import { AwardsDemo, slides } from './mediaSamples';
import { CategoriesDemo, MomentsDemo, BenefitsDemo, ReviewsDemo, DiscountsDemo, GuidesDemo } from './CardsDemo';
import { CommerceDemo } from './CommerceDemo';
import { HeaderDemo, FooterDemo } from './ShellDemo';
import { asset } from './shared';
import './demo.css';

const brand = {
  key: 'brand', title: 'Leading the Future of Smart Home Fitness',
  description: 'Powered by AI, intelligent motion algorithms, and AR, MERACH delivers science-based fitness and health solutions for every home.',
  alt: 'MERACH training', src: asset('v3/brand.png'),
};

function AppDemo() {
  const device = (name: string, key?: string) => <img key={name} className={key} src={asset('v3/' + name + '.png')} alt="" loading="lazy" />;
  return (
    <section id="smart-connectivity">
      <div className="mv3-wrap mv3-card-header">
        <h2 className="mv3-heading">Smart Connectivity</h2>
        <Link preset="app" href="#downloads">Explore Our App</Link>
      </div>
      <div className="mv3-devices" role="img" aria-label="MERACH App, training challenges, live classes, virtual routes and equipment tracking">
        {device('f4a3a45cd8b86c5b', 'mv3-challenges')}
        <div className="mv3-routes">{device('ee2154a2a87eb2f3')}{device('fa80c1fc9027b8e1')}</div>
        {device('1ef7bcf6a73303c6', 'mv3-equipment')}
        <div className="mv3-hand">
          {device('app-phone')}
          <div className="mv3-phone-logo"><img alt="" src={asset('v3/0d039777d5280097.svg')} loading="lazy" />Global Home Fitness Expert</div>
        </div>
        {device('d80a8faaa7837635', 'mv3-training')}
        <div className="mv3-classes">{device('a5fd1c9a16580d60')}{device('645c50f789c76601')}{device('38df94dc1fb18c91')}</div>
        {device('1f65c39bec6d4394', 'mv3-stats')}
      </div>
    </section>
  );
}

interface Detail { title: string; description: string; image?: string; bundle?: boolean }
interface BagItem { price: number; quantity: number }
export default function HomepageDemo() {
  const [category, setCategory] = useState('equipment');
  const [detail, setDetail] = useState<Detail>();
  const [bagOpen, setBagOpen] = useState(false);
  const [selection, setSelection] = useState('2');
  const [bag, setBag] = useState<Record<string, BagItem>>({ '2': { price: 399, quantity: 1 } });
  const [notice, setNotice] = useState({ text: '', id: 0 });
  const notify = (text: string) => setNotice(last => ({ text, id: last.id + 1 }));
  const show = (title: string, description: string, image?: string) => setDetail({ title, description, image });
  const rows = Object.entries(bag).filter(([, item]) => item.quantity);
  const count = rows.reduce((n, [, item]) => n + item.quantity, 0);
  const total = rows.reduce((n, [, item]) => n + item.price * item.quantity, 0);
  const change = (id: string, price: number, delta: number) => setBag(previous => ({
    ...previous, [id]: { price, quantity: Math.max(0, (previous[id]?.quantity ?? 0) + delta) },
  }));
  const add = (id = selection, price = 399) => {
    change(id, price, 1);
    setDetail(undefined);
    notify('Preview only · Corner Gym option ' + id + ' added to bag.');
  };
  const go = (id: string) => document.getElementById(id)?.scrollIntoView();
  useEffect(() => {
    if (location.hash) go(location.hash.slice(1));
  }, []);
  return (
    <div className="mv3-demo">
      <HeaderDemo count={count} onBag={() => setBagOpen(true)} onNotify={notify} onCategory={setCategory} onDetail={show} />
      <main>
        <div id="hero">
          <MediaBanner slides={slides} ariaLabel="Featured equipment" actions={(_, phone) => (
            <>
              <Button preset="hero" variant="brand" onClick={() => go(phone ? 'bundle' : 'system')}>{phone ? 'Shop Now' : 'Learn More'}</Button>
              <Button preset="hero" variant="white" onClick={() => go(phone ? 'system' : 'bundle')}>{phone ? 'Learn More' : 'Shop Now'}</Button>
            </>
          )} />
        </div>
        <CategoriesDemo value={category} onChange={setCategory} onDetail={show} />
        <CommerceDemo onAdd={add} onSelect={setSelection} onDetail={(title, description, image) => setDetail({ title, description, image, bundle: true })} />
        <MomentsDemo onDetail={show} />
        <div id="awards"><AwardsDemo /></div>
        <BenefitsDemo onDetail={show} />
        <AppDemo />
        <ReviewsDemo onDetail={show} />
        <DiscountsDemo onDetail={show} />
        <GuidesDemo onDetail={show} />
        <div id="brand">
          <MediaBanner slides={[brand]} variant="brand" ariaLabel="About MERACH" actions={(_, phone) => phone
            ? <Button preset="brand" variant="white" onClick={() => show(brand.title, brand.description, brand.src)}>Learn More</Button>
            : <Button preset="brand" onClick={() => add()}>Add to Cart</Button>} />
        </div>
      </main>
      <FooterDemo onNotify={notify} />
      <Dialog preset="store" closeLabel="Close" showActions={!!detail?.bundle} open={!!detail} onClose={() => setDetail(undefined)} title={detail?.title}
        description={detail?.description} showCancel={false}
        confirmText="Add to Cart" onConfirm={detail?.bundle ? () => add() : undefined}>
        {detail?.image && <img src={detail.image} alt="" />}
        <p>Local preview only. No orders or video playback.</p>
      </Dialog>
      <Dialog preset="store" closeLabel="Close" open={bagOpen} onClose={() => setBagOpen(false)}
        title="Shopping Bag" description="Local preview only. No orders will be placed." showCancel={false} confirmText="Continue shopping"
        onConfirm={() => { setBagOpen(false); go('bundle'); }}>
        {rows.map(([id, item]) => (
          <div className="mv3-bag-row" key={id}>
            <span>Corner Gym · Option {id} · ${item.price.toFixed(2)}</span>
            <InputNumber preset="bag" ariaLabel={'Quantity · ' + id}
              decreaseLabel={'Remove one · ' + id} increaseLabel={'Add one · ' + id}
              value={item.quantity} onChange={next => change(id, item.price, next - item.quantity)} />
          </div>
        ))}
        <p role="status">{count ? 'Subtotal · $' + total.toFixed(2) : 'Your bag is empty.'}</p>
      </Dialog>
      <Toast preset="store" key={notice.id} intent="info" title={notice.text} open={!!notice.text} onClose={() => setNotice(last => ({ ...last, text: '' }))} />
    </div>
  );
}
