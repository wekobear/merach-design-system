import { useState } from 'react';
import { Link } from '../merach-ui/Link';
import { BenefitCard } from '../merach-ui/BenefitCard';
import { CardRail } from '../merach-ui/CardRail';
import { FeatureCard } from '../merach-ui/FeatureCard';
import { ProductCard } from '../merach-ui/ProductCard';
import { ReviewCard } from '../merach-ui/ReviewCard';
import { Tabs } from '../merach-ui/Tabs';
import { usePhone } from '../merach-ui/usePhone';
import { asset } from './shared';

interface DetailProps {
  onDetail: (title: string, description: string, image?: string) => void;
}

export const categories = [
  { name: 'Full-Body Rowing', equipment: 'Rowing Machine', goal: 'Full-Body Rowing', photo: 'v3/rowing.png', cutout: 'cat-rowers.png' },
  { name: 'Exercise Bikes', equipment: 'Exercise Bike', goal: 'Fat Burn HIIT', photo: 'v3/bike.png', cutout: 'cat-bikes.png', crop: 'mv3-bike' },
  { name: 'Walking Pads', equipment: 'Walking Pad', goal: 'Daily Steps', photo: 'v3/walking-pad.png', cutout: 'cat-walkingpad.png', crop: 'mv3-pad' },
  { name: 'Home Strength', equipment: 'Home Strength', goal: 'Home Strength', photo: 'v3/strength.png', cutout: 'cat-strength.jpg', crop: 'mv3-small-cutout' },
  { name: 'Active Recovery', equipment: 'Active Recovery', goal: 'Active Recovery', photo: 'v3/recovery.png', cutout: 'cat-essential.png', crop: 'mv3-small-cutout' },
];

interface CategoryProps extends DetailProps {
  value: string;
  onChange: (key: string) => void;
}

export function CategoriesDemo({ onDetail, value, onChange }: CategoryProps) {
  const byGoal = value === 'goal';
  return (
    <section className="mv3-categories" id="categories">
      <div className="mv3-wrap">
        <div className="mv3-card-header">
          <h2 className="mv3-heading">A Good Fit Starts with You</h2>
          <Tabs
            variant="segmented" segmentSize="category" ariaLabel="Browse products"
            value={value} onChange={onChange}
            items={[{ key: 'equipment', label: 'By Equipment' }, { key: 'goal', label: 'By Goal' }]}
          />
        </div>
        <CardRail layout="category" ariaLabel="Equipment pages" key={value}>
          {categories.map(({ name, equipment, goal, photo, cutout, crop }) => {
            const src = asset(byGoal ? cutout : photo);
            return (
              <FeatureCard
                key={equipment} variant="category" className={crop}
                title={byGoal ? goal : name} src={src} alt={equipment}
                onClick={() => onDetail(equipment, goal, src)}
              />
            );
          })}
        </CardRail>
      </div>
    </section>
  );
}

const studio = {
  title: 'Living Room Studio',
  description: 'Furniture-grade wood and sleek matte steel crafted for modern interiors.',
};

interface Scene {
  title: string;
  description: string;
  image: string;
  alt?: string;
  crop?: string;
}

const spaces: Record<string, Scene[]> = {
  Garage: [
    { ...studio, image: 'v3/outdoor-rowing.png', alt: 'Outdoor rowing with a wooden rower', crop: 'mv3-outdoor' },
    { ...studio, image: 'v3/lake-rowing.jpg', alt: 'Indoor rowing overlooking the water', crop: 'mv3-lake' },
    { ...studio, image: 'v3/room-rowing.png', alt: 'Low-impact rowing at home', crop: 'mv3-room' },
  ],
  Bedroom: [
    { title: 'Quiet Morning Walk', description: 'Start the morning with a walk before your first meeting.', image: 'moment-bedroom-1.jpg' },
    { title: 'Evening Wind-Down', description: 'Low-impact cycling that clears the mind without disturbing the home.', image: 'moment-bedroom-2.jpg' },
    { title: 'Active Recovery', description: 'Loosen tight muscles with gentle vibration recovery before sleep.', image: 'moment-bedroom-3.jpg' },
  ],
  'Living Room': [
    { ...studio, image: 'cat-lifestyle-rowers.jpg' },
    { title: 'Family Challenge', description: 'Sync live leaderboards to your TV through the MERACH App.', image: 'cat-lifestyle-bikes.jpg' },
    { title: 'Weekend Endurance', description: 'Scenic interactive routes from the comfort of your sofa view.', image: 'cat-lifestyle-walkingpad.jpg' },
  ],
};

export function MomentsDemo({ onDetail }: DetailProps) {
  const [space, setSpace] = useState('Garage');
  return (
    <section className="mv3-moments mv3-wrap" id="moments">
      <h2 className="mv3-heading">Equipment for Moments In Your Day</h2>
      <Tabs
        variant="segmented" segmentSize="scene" ariaLabel="Training space"
        items={Object.keys(spaces).map(key => ({ key, label: key }))}
        value={space} onChange={setSpace} className="mv3-space-tabs"
      />
      <CardRail layout="scene" key={space} ariaLabel="Scene gallery">
        {spaces[space].map(({ title, description, image, alt, crop }) => (
          <FeatureCard
            key={image} variant="scene" title={title} description={description}
            src={asset(image)} alt={alt ?? title} actionText="Learn More"
            ariaLabel={'Learn More · ' + (alt ?? title)} className={crop}
            onClick={() => onDetail(title, description, asset(image))}
          />
        ))}
      </CardRail>
    </section>
  );
}

export function BenefitsDemo({ onDetail }: DetailProps) {
  const title = 'Global Elite Membership';
  const description = 'Become a member to earn EcoCredits and exclusive rewards every time you shop.';
  return (
    <section className="mv3-values mv3-wrap" id="values">
      <h2 className="mv3-heading">Our values lead the way</h2>
      <CardRail layout="benefit" ariaLabel="Membership benefits">
        {Array.from({ length: 5 }, (_, i) => (
          <BenefitCard
            key={i} title={title} description={description}
            icon={(
              <picture>
                <source media="(max-width: 767px)" srcSet={asset(i === 2 ? 'v3/50fc809f2ced6544.svg' : 'v3/6675006421f675be.svg')} />
                <img src={asset('v3/b579eed215519844.svg')} alt="" loading="lazy" />
              </picture>
            )}
            onClick={() => onDetail(title, description)}
          />
        ))}
      </CardRail>
    </section>
  );
}

const treadmill = { title: 'MERACH T12 Treadmill', subtitle: 'Auto-Incline Cushioned Folding', image: 'cat-treadmills.png' };
const rower = { title: 'NovaRow 950 Water Rower', subtitle: 'Natural Water Resistance', image: 'cat-rowers.png' };
const coach = { author: 'Liam Wilson', avatar: 'review-liam-avatar.png', product: treadmill };
const influencerReviews = [
  { ...coach, image: 'review-olivia-bg.png', alt: 'Athlete in a home gym', crop: 'mv3-athlete' },
  { ...coach, image: 'review-liam-bg.png', alt: 'Fitness coach in blue', crop: 'mv3-coach' },
  { ...coach, image: 'v3/77bc76385f30408d.png', alt: 'Athlete in a training studio', crop: 'mv3-studio' },
];
const consumerReviews = [
  { author: 'Sophia Harris', avatar: 'review-sophia-avatar.png', image: 'review-sophia-bg.png', alt: 'Rowing machine by a window', crop: 'mv3-window', product: rower },
  { author: 'Ethan Carter', avatar: 'review-ethan-avatar.png', image: 'review-ethan-bg.png', alt: 'Detail of a wooden rower', crop: 'mv3-water', product: rower },
];

export function ReviewsDemo({ onDetail }: DetailProps) {
  const [source, setSource] = useState('influencers');
  const phone = usePhone();
  // The desktop prototype also includes both consumer portraits at the end of the first rail.
  const reviews = source === 'consumers' ? consumerReviews : phone ? influencerReviews : [...influencerReviews, ...consumerReviews];
  return (
    <section className="mv3-reviews mv3-wrap" id="reviews">
      <div className="mv3-card-header">
        <h2 className="mv3-heading">Voice from Real World</h2>
        <Tabs
          variant="segmented" segmentSize="review" ariaLabel="Review source"
          value={source} onChange={setSource}
          items={[{ key: 'influencers', label: 'Influencers' }, { key: 'consumers', label: 'Consumers' }]}
        />
      </div>
      <CardRail layout="review" key={source} ariaLabel="Community reviews">
        {reviews.map(({ author, image, alt, avatar, product, crop }) => (
          <ReviewCard
            key={image} author={author} avatar={asset(avatar)} rating={5}
            src={asset(image)} alt={alt} className={crop + ' mv3-review-demo'}
            ariaLabel={'Open review · ' + alt}
            onOpen={() => onDetail(author, '★★★★★ · ' + product.title, asset(image))}
            product={(
              <ProductCard
                variant="compact" image={<img src={asset(product.image)} alt="" loading="lazy" />}
                title={product.title} subtitle={product.subtitle} detailText="Learn More"
                onDetail={() => onDetail(product.title, product.subtitle, asset(product.image))}
              />
            )}
          />
        ))}
      </CardRail>
    </section>
  );
}

const groups = [
  { image: 'v3/group-firefighter.png', alt: 'First responders' },
  { image: 'v3/group-student.jpg', alt: 'Students', crop: 'mv3-students' },
  { image: 'v3/group-family.jpg', alt: 'Military families' },
];

export function DiscountsDemo({ onDetail }: DetailProps) {
  return (
    <section className="mv3-discounts" id="group-discount">
      <div className="mv3-card-header mv3-wrap">
        <h2 className="mv3-heading">Group Discount</h2>
        <Link preset="app" href="#downloads">Explore Our App</Link>
      </div>
      <CardRail layout="discount" ariaLabel="Group discount slides">
        {groups.map(({ image, alt, crop }) => (
          <FeatureCard
            key={image} variant="discount" src={asset(image)} alt={alt} className={crop}
            title="Minute Workouts" ariaLabel={'Minute Workouts · ' + alt}
            onClick={() => onDetail('Group Discount', alt, asset(image))}
          />
        ))}
      </CardRail>
    </section>
  );
}

const articles = [
  { image: 'v3/efb83feb3f193e6e.jpg', alt: 'Walking pad in a sunny living room', crop: 'mv3-sunny' },
  { image: 'blog-3.png', alt: 'Home strength and cardio training', crop: 'mv3-strength' },
  { image: 'v3/0e78a98882ffde62.jpg', alt: 'Running on a compact treadmill', crop: 'mv3-compact' },
  { image: 'v3/653d82375c3265b4.png', alt: 'Running on an incline treadmill', crop: 'mv3-incline' },
];

export function GuidesDemo({ onDetail }: DetailProps) {
  const title = 'Find the Right Equipment';
  return (
    <section className="mv3-guides mv3-wrap" id="guidance">
      <h2 className="mv3-heading">Find Guidance for Your Goals</h2>
      <CardRail layout="guide" ariaLabel="Guidance articles">
        {articles.map(({ image, alt, crop }) => (
          <FeatureCard
            key={image} variant="guide" title={title} src={asset(image)} alt={alt}
            description={<>{treadmill.title}<br />{treadmill.subtitle}</>}
            className={crop} ariaLabel={title + ' · ' + alt}
            onClick={() => onDetail(title, treadmill.title + ' · ' + treadmill.subtitle, asset(image))}
          />
        ))}
      </CardRail>
    </section>
  );
}
