import { useLayoutEffect, useRef, useState } from 'react';
import { CarouselControls, Switch, Tabs, type MerachSegmentSize } from '../merach-ui';
import { CodeBlock, Section } from '../MerachComponentDocs';
import { measuredSize } from './measurements';
import './v3-navigation.css';

interface PreviewProps {
  phone: boolean;
}

interface SegmentExample {
  name: string;
  size: MerachSegmentSize;
  items: { key: string; label: string }[];
}

const segments: SegmentExample[] = [
  {
    name: '商品分类', size: 'category',
    items: [{ key: 'equipment', label: 'By Equipment' }, { key: 'goal', label: 'By Goal' }],
  },
  {
    name: '训练场景', size: 'scene',
    items: [
      { key: 'garage', label: 'Garage' }, { key: 'bedroom', label: 'Bedroom' },
      { key: 'living-room', label: 'Living Room' },
    ],
  },
  {
    name: '评价来源', size: 'review',
    items: [{ key: 'influencers', label: 'Influencers' }, { key: 'consumers', label: 'Consumers' }],
  },
];

function SegmentRow({ name, size, items }: SegmentExample) {
  const [value, setValue] = useState(items[0].key);
  const [dimensions, setDimensions] = useState('');
  const frame = useRef<HTMLDivElement>(null);

  // A narrow docs column may constrain the track. Report the real rendered dimensions.
  useLayoutEffect(() => {
    const track = frame.current?.firstElementChild;
    if (!(track instanceof HTMLElement)) return;
    const observer = new ResizeObserver(() => {
      setDimensions(measuredSize(track));
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mv3-nav-doc-row">
      <div className="mv3-nav-doc-caption">
        <strong>{name}</strong>
        <code>segmentSize="{size}"</code>
      </div>
      <div className="mv3-nav-doc-segment" ref={frame}>
        <Tabs
          variant="segmented"
          segmentSize={size}
          items={items}
          value={value}
          onChange={setValue}
          ariaLabel={name}
        />
      </div>
      <div className="mv3-nav-doc-caption">
        <span>{dimensions}</span>
        <output>value="{value}"</output>
      </div>
    </div>
  );
}

export function SegmentedPreview({ phone }: PreviewProps) {
  return (
    <div className="grid min-w-0 gap-4">
      <Section className="mv3-doc-control" title="首页方案 3 · 分段切换栏">
        <div className="mv3-nav-doc">
          <p>
            <code>variant="segmented"</code> · {phone ? '14' : '16'} px 字号，20 px 行高，4 px 内边距和圆角。
            悬停只显示手型。点击或用方向键切换，白底跟随选中项。
          </p>
          {segments.map(item => <SegmentRow key={item.size} {...item} />)}
        </div>
      </Section>
      <CodeBlock code={`import { useState } from 'react';
import { Tabs } from '@/components/merach-ui';

export function SceneFilter() {
  const [value, setValue] = useState('garage');
  return (
    <Tabs
      variant="segmented"
      segmentSize="scene"
      ariaLabel="训练场景"
      items={[
        { key: 'garage', label: 'Garage' },
        { key: 'bedroom', label: 'Bedroom' },
        { key: 'living-room', label: 'Living Room' },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}`} />
    </div>
  );
}

export function CarouselControlsPreview({ phone }: PreviewProps) {
  const [page, setPage] = useState(0);
  const [hero, setHero] = useState(0);
  const [loop, setLoop] = useState(true);
  return (
    <Section title="首页方案 3 · 轮播控制">
      <div className="mv3-nav-doc">
        <div className="mv3-nav-doc-row">
          <div className="mv3-nav-doc-caption">
            <strong>场景与优惠</strong>
            <code>variant="standard"</code>
            <output>第 {page + 1} / 3 页</output>
          </div>
          <div className="mv3-nav-doc-pager">
            <CarouselControls
              count={3}
              activeIndex={page}
              onChange={setPage}
              showArrows={!phone}
              loop={loop}
              ariaLabel="场景与优惠分页"
              previousLabel="上一页"
              nextLabel="下一页"
            />
          </div>
          <p>
            黑点 6 × 6px，选中为 #14C3FF 蓝条 18 × 6px，净距 6px。热区高 44px，间隙各分 3px，首尾向外扩。
            {phone
              ? '手机仅显示分页点，点组宽度保持不变。'
              : '箭头图标 24 px，方形反馈区 40 × 40 px，点击区 44 × 44 px。循环模式两侧等亮，禁用时变淡。'}
          </p>
          {!phone && (
            <Switch
              label="循环翻页（关闭后首尾页禁用对应箭头）"
              checked={loop}
              onChange={setLoop}
            />
          )}
        </div>
        <div className="mv3-nav-doc-row">
          <div className="mv3-nav-doc-caption">
            <strong>首屏轮播</strong>
            <code>variant="hero"</code>
            <output>第 {hero + 1} / 2 页</output>
          </div>
          <div className="mv3-nav-doc-pager mv3-nav-doc-dark">
            <CarouselControls
              variant="hero"
              count={2}
              activeIndex={hero}
              onChange={setHero}
              showArrows={false}
              ariaLabel="首屏分页"
            />
          </div>
          <p>白点 8 × 8px，选中为白条 32 × 8px。净距 8px，热区各分 4px。可用方向键、Home 或 End 切换。</p>
        </div>
      </div>
    </Section>
  );
}
