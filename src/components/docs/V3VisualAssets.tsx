import { useState } from 'react';
import { Button, CarouselControls, Image, Tabs } from '../merach-ui';
import { Section } from '../MerachComponentDocs';
import { asset } from '../v3/shared';
import { useExamplePhone, useExampleViewport } from './ExampleViewport';

const tools = [
  { label: '搜索', phone: '4dc4a72fe1cd91d6', desktop: 'a4ec32c00ab708c6' },
  { label: '账户', phone: 'aa46be719503b6f0', desktop: 'b33e844c45fb1064' },
  { label: '购物袋', phone: '63eb0981e426f5af', desktop: 'e2caa61c43c54b70' },
];

export function IconSpecView() {
  const phone = useExamplePhone();
  const [selected, setSelected] = useState('');
  const [page, setPage] = useState(0);
  const { width } = useExampleViewport();
  const size = phone ? 21 : width === 1440 ? 19 : 24;
  return (
    <div className="grid min-w-0 gap-4 text-sm">
      <Section title="首页导航图标">
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-[var(--merach-radius-card)] py-4"
          style={{ background: phone ? 'var(--merach-white)' : 'var(--merach-v3-ink)' }}>
          {tools.map(({ label, phone: dark, desktop: light }) => (
            <Button key={label} preset="nav" aria-label={label}
              onClick={() => setSelected(label)}>
              <img alt="" src={asset('v3/' + (phone ? dark : light) + '.svg')} />
            </Button>
          ))}
        </div>
        <p className="mt-3">搜索、账户、购物袋 · 图标 {size} × {size} px，按钮点击区 44 × 44 px。</p>
        <output className="text-[var(--muted)]">{selected ? '已点击' + selected : '点击图标查看对应操作名称。'}</output>
      </Section>
      <Section title="轮播翻页图标">
        <CarouselControls count={3} activeIndex={page} onChange={setPage} showArrows={!phone}
          ariaLabel="图标分页示例" previousLabel="上一页" nextLabel="下一页" />
        <p className="mt-3">{phone
          ? '手机仅显示分页点，点按即可换页。'
          : '24 px 箭头居中放在 40 px 方形反馈区内，点击区扩展至 44 px。悬停浅灰，按下为品牌蓝。'}</p>
        <output className="text-[var(--muted)]">第 {page + 1} / 3 页</output>
      </Section>
    </div>
  );
}

// The outer card owns the corners. Frame sizes are the measured 390 / 1920 CSS boxes.
const frames = [
  { key: 'scene', label: '场景', image: 'v3/lake-rowing.jpg', alt: '窗边的划船训练',
    phone: [320, 415, 4], desktop: [467, 604, 6], note: '为底部标题、说明和操作按钮留出空间。' },
  { key: 'review', label: '评价', image: 'review-liam-bg.png', alt: '穿蓝色运动上衣的健身教练',
    phone: [285, 507, 8], desktop: [350, 463, 6], note: '避开左上角作者信息、中央播放键和底部商品条。' },
  { key: 'discount', label: '优惠', image: 'v3/group-firefighter.png', alt: '消防员人群优惠',
    phone: [350, 183, 6], desktop: [796, 416, 6], note: '底部叠加优惠标题和右箭头，人物面部应在文字上方。' },
  { key: 'guide', label: '指南', image: 'v3/653d82375c3265b4.png', alt: '使用坡度跑步机训练',
    phone: [344, 216, 6], desktop: [345, 216, 0], note: '标题和说明位于封面下方。画框仅展示封面区域。' },
];

export function MaterialSpecView() {
  const phone = useExamplePhone();
  const [key, setKey] = useState(frames[0].key);
  const frame = frames.find(item => item.key === key)!;
  const [width, height, radius] = phone ? frame.phone : frame.desktop;
  const corners = radius === 0 ? '0px' : radius === 8 ? 'var(--merach-v3-radius-lg)'
    : radius === 6 ? 'var(--merach-v3-radius-md)' : 'var(--merach-v3-radius-sm)';
  return (
    <Section title="首页图片裁切与内容位置" className="mv3-doc-control">
      <div className="grid min-w-0 gap-4 text-sm">
        <Tabs variant="segmented" ariaLabel="物料类型" items={frames} value={key} onChange={setKey} />
        <div>
          <output>{frame.label} · {width} × {height} px · {frame.key === 'guide' ? '顶部' : '外框'}圆角 {radius} px</output>
          <p className="mt-1 text-[var(--muted)]">{frame.note} 窄栏按比例缩放，点击可查看原图。</p>
        </div>
        <Image key={frame.key} src={asset(frame.image)} alt={frame.alt} radius="none" fit="cover"
          aspectRatio={width + ' / ' + height} previewable
          className="w-full justify-self-center overflow-clip focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--merach-v3-focus)]"
          style={{ maxWidth: width, borderRadius: frame.key === 'guide' ? corners + ' ' + corners + ' 0 0' : corners }} />
      </div>
    </Section>
  );
}
