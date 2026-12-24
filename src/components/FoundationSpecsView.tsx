import React, { useState } from 'react';
import { useExamplePhone, useExampleViewport } from './docs/ExampleViewport';
import { Check, ChevronRight, Copy, Layers, Maximize2, Monitor, Smartphone, Sparkles, Tablet } from 'lucide-react';
import { Button, CarouselControls, SubscribeForm, Tabs, Tag } from '@/components/merach-ui';

/* ==========================================================================
 * Merach foundations and responsive homepage V3 examples.
 * Exports: RadiusSpecView, LayoutSpecView, EffectsSpecView
 * ========================================================================== */

const CopyChip: React.FC<{ value: string; label?: string }> = ({ value, label }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).catch(() => {});
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
      }}
      className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] bg-[var(--default)] px-2 py-0.5 font-mono text-[11px] text-[var(--foreground)] transition-colors hover:bg-[var(--default-hover)]"
      title={`复制 ${value}`}
    >
      <span>{label ?? value}</span>
      {copied ? (
        <Check className="h-3 w-3 text-[#066A50] dark:text-[#08D994]" />
      ) : (
        <Copy className="h-3 w-3 text-[var(--muted)]" />
      )}
    </button>
  );
};

/* --------------------------------------------------------------------------
 * 1. Radius 圆角规范 (atom-radius)
 * -------------------------------------------------------------------------- */
const RADIUS_TIERS = [
  { token: '--merach-button-radius-cta', value: '6px', name: '首屏、套餐与品牌',
    usage: '按钮与卡片默认 6px，含首屏、商详、吸底和套餐单选行。权益卡、优惠卡和节省标签同为 6px。', frequency: '主要操作', previewClass: 'rounded-[var(--merach-button-radius-cta)]' },
  { token: '--merach-radius-control', value: '4px', name: '切换与次级控件',
    usage: '场景和 App 按钮、分段切换、套餐档位、分类卡、商品条及图片折扣标签。场景卡手机为 4px，桌面为 6px。', frequency: '紧凑控件', previewClass: 'rounded-[var(--merach-radius-control)]' },
  { token: '--merach-radius-form', value: '8px', name: '表单与订阅',
    usage: 'Form 内的输入框、订阅输入框和订阅提交按钮均为 8px。手机评价卡同为 8px，桌面评价卡为 6px。', frequency: '表单与评价', previewClass: 'rounded-[var(--merach-button-radius-subscribe)]' },
  { token: '--merach-radius-modal', value: '16px', name: '弹窗与抽屉',
    usage: '弹窗面板、移动端底部抽屉的外露顶角和手机套餐面板底角。', frequency: '浮层与面板', previewClass: 'rounded-[var(--merach-radius-modal)]' },
  { token: '--merach-radius-pill', value: '200px / 50%', name: '胶囊与正圆',
    usage: '显式 pill 搜索框和轻提示使用胶囊。头像、播放键和热点保持圆形。', frequency: '特定形状', previewClass: 'rounded-[var(--merach-radius-pill)]' },
  { token: '--merach-arrow-radius', value: '0px', name: '翻页方形底',
    usage: '场景和优惠区外置翻页箭头。方形反馈区 40px，图标 24px，点击范围 44px。', frequency: '轮播控制', previewClass: 'rounded-none' },
] as const;

export const RadiusSpecView: React.FC = () => {
  const phone = useExamplePhone();
  const [activeTier, setActiveTier] = useState(0);
  const [page, setPage] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="space-y-6">
      <section className="mv3-doc-control hero-surface space-y-4 rounded-[6px] border border-[var(--merach-gray-3)] p-4">
        <h2 className="text-base font-semibold">首页方案 3 · 控件圆角</h2>
        <p className="text-sm leading-5 text-[var(--muted)]">
          {phone ? '手机 md 按钮高 38px，默认圆角 6px。' : '桌面通用 md 按钮高 44px，默认圆角 6px。'}
          首页按钮按使用场景选择 preset。固定圆角以 2px 为步长。
        </p>
        <div className="flex flex-wrap items-center gap-2 rounded-[6px] bg-[var(--merach-v3-ice)] p-4">
          <Button preset="hero">Shop Now</Button>
          <Button preset="hero" variant="outline">Learn More</Button>
          <span className="text-xs text-black">首屏 · 6px</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-[6px] bg-[var(--merach-v3-ice)] p-4 text-black">
          <Button preset="scene" variant="white" iconRight={<ChevronRight aria-hidden size={24} strokeWidth={2.5} />}>Learn More</Button>
          <Tag preset="discount">20% OFF</Tag>
          <span className="text-xs">场景、折扣 · 4px</span>
        </div>
        <div className="mv3-subscription-preview gap-2">
          <SubscribeForm onChange={() => setSubmitted(false)} onSubscribe={() => setSubmitted(true)} />
          <span role="status" className="text-xs text-[var(--merach-v3-footer-text)]">
            订阅 · 8px · {submitted ? '邮箱格式正确，未发送或保存。' : '仅校验邮箱格式，不发送或保存。'}
          </span>
        </div>
        <div className="rounded-[6px] bg-[var(--merach-v3-ice)] p-3 text-black">
          <span className="text-xs">{phone ? '手机仅显示分页点' : '桌面翻页 · 0px'}</span>
          <CarouselControls count={3} activeIndex={page} onChange={setPage} showArrows={!phone} ariaLabel="方形翻页示例" />
        </div>
      </section>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">复制所选变量</span>
        <CopyChip value={`var(${RADIUS_TIERS[activeTier].token})`} />
      </div>
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {RADIUS_TIERS.map((tier, idx) => {
          const selected = activeTier === idx;
          return (
            <button
              key={tier.token}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveTier(idx)}
              className={`hero-surface cursor-pointer rounded-[6px] border p-5 text-left transition-all ${
                selected
                  ? 'border-[#14C3FF] ring-2 ring-[#14C3FF]/20'
                  : 'border-[var(--merach-gray-3)]/70 hover:border-black/30 dark:hover:border-white/25'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-medium text-[var(--muted)]">{tier.frequency}</div>
                  <div className="mt-0.5 text-[15px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                    {tier.name}
                  </div>
                </div>
                <span className="rounded-[4px] bg-black px-2 py-0.5 font-mono text-[12px] font-medium text-white tabular-nums dark:bg-white dark:text-black">
                  {tier.value}
                </span>
              </div>

              {/* Visual Corner Specimen */}
              <div className="mt-4 flex items-center gap-4 rounded-[6px] bg-[var(--background)] p-4">
                <div
                  className={`flex h-14 w-24 shrink-0 items-center justify-center border-2 border-black bg-[var(--surface)] text-[12px] font-semibold tabular-nums text-[var(--foreground)] dark:border-white ${tier.previewClass}`}
                >
                  {tier.value}
                </div>
                <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">
                  <div className="font-mono text-[11.5px] text-[#0077A8] dark:text-[#14C3FF]">
                    var({tier.token})
                  </div>
                  <p className="text-[12px] leading-relaxed text-[var(--muted)]">{tier.usage}</p>
                </div>
              </div>
            </button>
          );
        })}
      </section>

    </div>
  );
};

const BREAKPOINTS = [
  { tier: '宽屏', range: '≥ 1920px', cols: '内容区上限 1440px', pad: '1920 时为 240px', note: '卡片间隔 20px' },
  { tier: '桌面', range: '1680–1919px', cols: '分类五列', pad: '约 12.5%，按 4px 取整', note: '卡片间隔 20px' },
  { tier: '紧凑桌面', range: '1280–1679px', cols: '分类五列', pad: '按宽度计算', note: '卡片间隔 16px' },
  { tier: '平板', range: '768–1279px', cols: '分类五列', pad: '最小 24px', note: '卡片间隔 12px' },
  { tier: '手机', range: '≤ 767px', cols: '单列与横滑', pad: '16px', note: '390px 下分类分三页' },
] as const;

const SPACING = [
  { name: 'None', phone: 0, compact: 0, desktop: 0, desc: '公告、导航、首屏' },
  { name: 'Small', phone: 24, compact: 48, desktop: 48, desc: '热点到套餐' },
  { name: 'Medium', phone: 32, compact: 64, desktop: 64, desc: '默认 · 分类、规格、评价' },
  { name: 'Large', phone: 64, compact: 72, desktop: 96, desc: '场景、商详概览' },
] as const;

const RHYTHM_TOKENS = [
  ...SPACING.map(item => ({ ...item, token: '--merach-space-' + item.name.toLowerCase() })),
  { token: '--merach-v3-gutter', phone: 16, compact: 180, desktop: 240, desc: '常规内容单侧页边距' },
  { token: '--merach-v3-gap', phone: 12, compact: 16, desktop: 20, desc: '常规卡间距' },
  { token: '--merach-v3-step', phone: 4, compact: 4, desktop: 4, desc: '微调步长' },
  { token: '--merach-grid', phone: 8, compact: 8, desktop: 8, desc: '排布网格' },
  { token: '--merach-v3-hit', phone: 44, compact: 44, desktop: 44, desc: '常规最小点击范围' },
];

const basisFor = (w: number) => w <= 767 ? 390 : w < 1680 ? 1440 : 1920;

export const LayoutSpecView: React.FC = () => {
  const { width, select } = useExampleViewport();
  const [simulation, setSimulation] = useState<number>(width);
  const viewport = basisFor(simulation) === width ? simulation : width;
  React.useLayoutEffect(() => setSimulation(viewport), [viewport]);
  const setViewport = (value: number) => {
    setSimulation(value);
    select(basisFor(value));
  };
  const column = width === 390 ? 'phone' : width === 1440 ? 'compact' : 'desktop';
  const computedPad = viewport <= 767 ? 16 : Math.max(24,
    Math.round(Math.min(viewport / 8, viewport * .3 - 252) / 4) * 4,
    Math.ceil((viewport / 2 - 720) / 4) * 4);
  const computedGap = viewport < 1280 ? 12 : viewport < 1680 ? 16 : 20;
  const cols = viewport < 768 ? 1 : 5;
  const tierName = BREAKPOINTS[viewport < 768 ? 4 : viewport < 1280 ? 3 : viewport < 1680 ? 2 : viewport < 1920 ? 1 : 0].tier;

  return (
    <div className="space-y-6">
      <section className="hero-surface space-y-4 rounded-[6px] border border-[var(--separator)] p-5">
        <h2 className="text-[17px] font-semibold">模块净距 · {width === 390 ? 'MO' : 'PC'} {width}</h2>
        <p className="text-sm leading-6">相邻模块只留一次间距，默认 Medium。≤767 用 MO 390，768–1679 用 PC 1440，≥1680 用 PC 1920。</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SPACING.map(item => (
            <div key={item.name}>
              <div className="mb-2 flex flex-wrap justify-between gap-1 text-sm font-semibold tabular-nums">
                <span>{item.name}</span><span>{item[column]}px</span>
              </div>
              <div data-space={item.name} className="grid rounded-[4px] bg-[var(--default)]"
                style={{ rowGap: 'var(--merach-space-' + item.name.toLowerCase() + ')' }}>
                <div className="h-4 rounded-[4px] bg-[#0077A8]" />
                <div className="h-4 rounded-[4px] bg-[#0077A8]" />
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-5 text-[var(--muted)]">按 8px 排布、4px 微调，尺寸取整。常规热区至少 44 × 44px。分页点热区高 44px，平分间隙，首尾向外扩。</p>
      </section>
      {/* Interactive Fluid Viewport Simulator */}
      <section className="hero-surface rounded-[6px] border border-[var(--merach-gray-3)]/70 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#14C3FF]/12 px-2 py-0.5 text-[11.5px] font-medium text-[#0077A8] dark:text-[#14C3FF]">
              <Maximize2 className="h-3 w-3" />
              <span>网格 · 8px 排布 / 4px 微调</span>
            </div>
            <h2 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
              页面留白与内容宽度
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { w: 390, label: '390 MO', Icon: Smartphone },
              { w: 768, label: '768 Pad', Icon: Tablet },
              { w: 1280, label: '1280 PC', Icon: Monitor },
              { w: 1440, label: '1440 PC', Icon: Monitor },
              { w: 1920, label: '1920 Max', Icon: Monitor },
            ].map(({ w, label, Icon }) => (
              <button
                key={w}
                type="button"
                aria-pressed={viewport === w}
                onClick={() => setViewport(w)}
                className={`inline-flex min-h-[var(--merach-v3-hit)] min-w-[var(--merach-v3-hit)] cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11.5px] font-medium tabular-nums transition-colors ${
                  viewport === w
                    ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-[var(--merach-gray-3)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Slider */}
        <div className="flex flex-wrap items-center gap-4 rounded-[6px] bg-[var(--background)] px-4 py-3">
          <span className="text-[12.5px] font-medium text-[var(--muted)]">模拟视口宽度</span>
          <input
            type="range"
            min={320}
            max={1920}
            step={1}
            value={viewport}
            onChange={(e) => setViewport(Number(e.target.value))}
            aria-label="模拟视口宽度"
            className="min-w-[180px] flex-1 accent-[#14C3FF]"
          />
          <span className="rounded-[4px] bg-black px-2.5 py-0.5 font-mono text-[12.5px] font-semibold text-white tabular-nums dark:bg-white dark:text-black">
            {viewport}px
          </span>
          <span className="text-[12px] font-medium text-[#0077A8] dark:text-[#14C3FF]">{tierName}</span>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: '内容宽度', value: `${viewport - 2 * computedPad}px` },
            { label: '左右安全边距', value: `${computedPad}px` },
            { label: '默认模块净距', value: `${SPACING[2][column]}px` },
            { label: '列间距 Gap', value: `${computedGap}px` },
          ].map((m) => (
            <div key={m.label} className="rounded-[6px] bg-[var(--background)] p-3.5">
              <div className="text-[11.5px] text-[var(--muted)]">{m.label}</div>
              <div className="mt-1 text-[18px] font-semibold tracking-tight tabular-nums text-[var(--foreground)]">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Visual Grid Preview */}
        <div className="rounded-[6px] border border-[var(--merach-gray-3)]/70 bg-[var(--background)] p-3">
          <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--muted)] tabular-nums">
            <span>安全边距 {computedPad}px</span>
            <span>{cols === 1 ? "单列内容" : "分类五列"}</span>
            <span>安全边距 {computedPad}px</span>
          </div>
          <div
            className="grid h-16 transition-all"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gap: `${computedGap / viewport * 100}%`,
              paddingInline: `${computedPad / viewport * 100}%`,
            }}
          >
            {Array.from({ length: cols }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-center rounded-[4px] bg-[#14C3FF]/16 font-mono text-[10px] font-medium text-[#0077A8] dark:text-[#14C3FF]"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Breakpoints Table */}
      <section className="hero-surface overflow-hidden rounded-[6px] border border-[var(--merach-gray-3)]/70">
        <div className="border-b border-[var(--separator)] px-5 py-4">
          <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">三端基准下的列宽与页边距细分</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--separator)] text-[var(--muted)]">
                <th className="px-5 py-2.5 font-medium">档位</th>
                <th className="px-5 py-2.5 font-medium">视口区间</th>
                <th className="px-5 py-2.5 font-medium">栅格策略</th>
                <th className="px-5 py-2.5 font-medium">左右边距</th>
                <th className="px-5 py-2.5 font-medium">说明</th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((bp) => (
                <tr key={bp.tier} className="border-b border-[var(--separator)] last:border-b-0">
                  <td className="px-5 py-3 font-medium text-[var(--foreground)]">{bp.tier}</td>
                  <td className="px-5 py-3 font-mono text-[11.5px] tabular-nums text-[#0077A8] dark:text-[#14C3FF]">
                    {bp.range}
                  </td>
                  <td className="px-5 py-3 text-[var(--foreground)]/85">{bp.cols}</td>
                  <td className="px-5 py-3 font-mono text-[11.5px] text-[var(--muted)]">{bp.pad}</td>
                  <td className="px-5 py-3 text-[var(--muted)]">{bp.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fluid Rhythm Tokens */}
      <section className="hero-surface overflow-hidden rounded-[6px] border border-[var(--merach-gray-3)]/70">
        <div className="border-b border-[var(--separator)] px-5 py-4">
          <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">三端间距与布局 CSS Tokens</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--separator)] text-[var(--muted)]">
                <th className="px-5 py-2.5 font-medium">Token</th>
                <th className="px-5 py-2.5 font-medium">MO 390</th>
                <th className="px-5 py-2.5 font-medium">PC 1440</th>
                <th className="px-5 py-2.5 font-medium">PC 1920</th>
                <th className="px-5 py-2.5 font-medium">用途</th>
              </tr>
            </thead>
            <tbody>
              {RHYTHM_TOKENS.map((t) => (
                <tr key={t.token} className="border-b border-[var(--separator)] last:border-b-0">
                  <td className="px-5 py-2.5">
                    <CopyChip value={`var(${t.token})`} label={t.token} />
                  </td>
                  <td className="px-5 py-2.5 font-mono text-[11.5px] text-[#0077A8] dark:text-[#14C3FF]">{t.phone}px</td>
                  <td className="px-5 py-2.5 font-mono text-[12px] tabular-nums text-[var(--foreground)]">{t.compact}px</td>
                  <td className="px-5 py-2.5 font-mono text-[12px] tabular-nums text-[var(--foreground)]">{t.desktop}px</td>
                  <td className="px-5 py-2.5 text-[var(--muted)]">{t.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 3. Effects 效果、层级与动效规范 (atom-effects)
 * -------------------------------------------------------------------------- */
const Z_LAYERS = [
  { layer: '2 – 10', name: '媒体叠层与悬浮角标', usage: 'Hero 渐变遮罩、ProductCard 左上角角标、视频播放控制条' },
  { layer: '2', name: '首页导航与公告', usage: '桌面导航覆盖首屏图片，手机导航在公告下方占据独立一行。' },
  { layer: '100', name: '模态框与抽屉 Backdrop', usage: 'Dialog 弹窗、Drawer 侧边/底部抽屉、Search 全局搜索浮层' },
  { layer: '120', name: '全局 Toast 反馈', usage: '黑底白字 200px 胶囊轻提示（最高视觉层级，自动消隐）' },
] as const;

function HomepageEffects() {
  const phone = useExamplePhone();
  const [page, setPage] = useState(0);
  return (
    <section className="hero-surface space-y-4 rounded-[6px] border border-[var(--separator)] p-5">
      <h2 className="font-semibold">首页与商详交互反馈</h2>
      <div className="flex flex-wrap gap-4">
        <Button preset="pdp">Buy now</Button>
        <Button preset="pdp" variant="outline">Add to cart</Button>
      </div>
      <p className="text-sm">主购悬停为 #14C3FF 蓝底黑字，加购悬停为黑底白字黑边。按下时保持原尺寸。</p>
      <div className="grid gap-3 rounded-[6px] bg-[var(--merach-v3-ice)] p-4">
        <Tabs variant="segmented" ariaLabel="分段悬停示例" items={[
          { key: 'equipment', label: 'By Equipment' }, { key: 'goal', label: 'By Goal' },
        ]} />
        <CarouselControls count={3} activeIndex={page} onChange={setPage} showArrows ariaLabel="翻页状态" />
      </div>
      <p className="text-sm leading-5">
        {phone && '手机首页只显示分页点。上方保留桌面箭头供对照。'}
        箭头悬停为 40px 方形浅灰底，按下为品牌蓝。键盘焦点为 2px 内描边。分段切换栏悬停只改变光标。
      </p>
      <p className="text-sm leading-5">卡片静置无阴影。分类卡放大器械图，权益卡改变背景、图标与描边，指南卡仅箭头变色。减弱动态效果时热点和奖项停止动画。</p>
    </section>
  );
}

export const EffectsSpecView: React.FC = () => {
  const phone = useExamplePhone();
  const [motionPlaying, setMotionPlaying] = useState(false);

  return (
    <div className="space-y-6">
      {/* Shadows & Glass Gallery */}
      <HomepageEffects />
      <section className="hero-surface rounded-[6px] border border-[var(--merach-gray-3)]/70 p-5 space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#14C3FF]/12 px-2 py-0.5 text-[11.5px] font-medium text-[#0077A8] dark:text-[#14C3FF]">
            <Sparkles className="h-3 w-3" />
            <span>阴影 · 毛玻璃 · 光效约束</span>
          </div>
          <h2 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
            四级空间景深与表面材质
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Card Hover / Explicit Elevation */}
          <div className="rounded-[6px] bg-[var(--background)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[var(--foreground)]">卡片投影 Card Shadow（默认无阴影）</span>
              <CopyChip value="0 4px 16px 0 rgba(156, 164, 172, 0.3)" label="复制阴影" />
            </div>
            <div className="flex h-24 items-center justify-center">
              <div className="merach-card-hover-shadow flex h-16 w-full max-w-[260px] cursor-pointer items-center justify-center rounded-[6px] border border-[var(--merach-gray-3)]/70 bg-[var(--surface)] text-[12.5px] font-medium text-[var(--foreground)] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-[3px]">
                静置无阴影 · PC 悬浮浮现投影
              </div>
            </div>
            <div className="font-mono text-[11px] leading-relaxed text-[var(--muted)]">
              X:0 Y:4 模糊:16 扩展:0 · #9CA4AC 30% · 0 4px 16px 0 rgba(156, 164, 172, 0.3)（仅 PC 悬浮或 shadow=&quot;always&quot; 启用）
            </div>
          </div>

          {/* Modal Elevation */}
          <div className="rounded-[6px] bg-[var(--background)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[var(--foreground)]">模态强投影 Modal Shadow</span>
              <CopyChip value="0 24px 60px rgba(0, 0, 0, 0.24)" label="复制阴影" />
            </div>
            <div className="flex h-24 items-center justify-center">
              <div className="flex h-16 w-full max-w-[240px] items-center justify-center rounded-[16px] bg-[var(--overlay)] text-[12.5px] font-medium text-[var(--foreground)] shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
                Dialog · 16px 圆角强浮层
              </div>
            </div>
            <div className="font-mono text-[11px] text-[var(--muted)]">
              border-radius: 16px · box-shadow: 0 24px 60px rgba(0,0,0,0.24)
            </div>
          </div>

          {/* Homepage navigation surface */}
          <div className="rounded-[6px] bg-[var(--background)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[var(--foreground)]">首页导航背景</span>
              <CopyChip value={phone ? 'var(--merach-white)' : 'background: var(--merach-v3-nav-glass); backdrop-filter: blur(50px)'} label={phone ? '白底' : 'blur(50px)'} />
            </div>
            <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-[6px] bg-gradient-to-r from-[#040507] via-[#0d2233] to-[#14C3FF]/70 p-3">
              <div className="grid w-full place-content-center text-sm font-medium"
                style={phone
                  ? { height: 56, background: 'var(--merach-white)', color: 'var(--merach-black)' }
                  : { height: 60, background: 'var(--merach-v3-nav-glass)', backdropFilter: 'blur(50px)', color: 'var(--merach-white)' }}>
                {phone ? '白底 · 56px' : '毛玻璃 · 60px'}
              </div>
            </div>
            <div className="font-mono text-[11px] text-[var(--muted)]">
              {phone ? '手机导航位于公告下方，使用不透明白底。' : '桌面导航覆盖首屏，底色 rgb(123 123 123 / 10%)，背景模糊 50px。'}
            </div>
          </div>

          {/* 3D Studio Dark Vignette */}
          <div className="rounded-[6px] bg-[var(--background)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[var(--foreground)]">3D 暗黑展台光晕 Studio Dark</span>
              <CopyChip value="#040507" label="#040507" />
            </div>
            <div
              className="flex h-24 items-center justify-center rounded-[6px] text-[12.5px] font-medium text-white"
              style={{
                background:
                  'radial-gradient(65% 65% at 50% 45%, rgba(20,195,255,0.22) 0%, rgba(4,5,7,0.96) 72%), #040507',
              }}
            >
              #040507 + 星河蓝核心径向光
            </div>
            <div className="font-mono text-[11px] text-[var(--muted)]">
              用于全沉浸式 3D 硬件交互展台与暗黑产品大片
            </div>
          </div>
        </div>
      </section>

      {/* Motion Curves + Focus Ring */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="hero-surface rounded-[6px] border border-[var(--merach-gray-3)]/70 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">动效曲线 Motion Curves</h3>
              <p className="mt-0.5 text-[12px] text-[var(--muted)]">
                短促反馈 0.2s ease · 卡片与浮层 0.35s 弹性减速
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={() => setMotionPlaying((v) => !v)}>
              {motionPlaying ? '复位' : '触发演示'}
            </Button>
          </div>
          <div className="space-y-3">
            {[
              { label: '--transition-fast', spec: '0.2s ease', transition: 'transform 0.2s ease' },
              {
                label: '--transition-med',
                spec: '0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
              },
            ].map((m) => (
              <div key={m.label} className="rounded-[6px] bg-[var(--background)] p-3">
                <div className="mb-2 flex items-center justify-between text-[11.5px]">
                  <span className="font-mono font-medium text-[var(--foreground)]">{m.label}</span>
                  <span className="font-mono text-[var(--muted)]">{m.spec}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--default)] p-0.5">
                  <div
                    className="h-full w-10 rounded-full bg-[#14C3FF]"
                    style={{
                      transition: m.transition,
                      transform: motionPlaying ? 'translateX(180px)' : 'translateX(0px)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Focus-Visible Accessibility Ring */}
        <div className="hero-surface rounded-[6px] border border-[var(--merach-gray-3)]/70 p-5 space-y-4">
          <div>
            <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">键盘焦点环 Focus-Visible</h3>
            <p className="mt-0.5 text-[12px] text-[var(--muted)]">
              通用控件保留可见的键盘焦点。首页按钮采用 3px 外描边与 2px 白色间隔，翻页箭头采用 2px 内描边。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-[6px] bg-[var(--background)] p-5">
            <Button preset="hero">Shop Now</Button>
            <span className="inline-flex h-10 items-center rounded-[200px] border border-[#14C3FF] bg-[var(--merach-gray-1)] px-4 text-[13px] text-[var(--muted)] ring-2 ring-[#14C3FF]/20">
              Focused Search Input
            </span>
          </div>
          <div className="font-mono text-[11.5px] text-[#0077A8] dark:text-[#14C3FF]">
            {`.mv3-cta:focus-visible { outline: 3px solid #006b99; outline-offset: 2px; }`}
          </div>
        </div>
      </section>

      {/* Z-Index Stack */}
      <section className="hero-surface overflow-hidden rounded-[6px] border border-[var(--merach-gray-3)]/70">
        <div className="flex items-center gap-2 border-b border-[var(--separator)] px-5 py-4">
          <Layers className="h-4 w-4 text-[var(--muted)]" />
          <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">Z-Index 四级层级栈</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--separator)] text-[var(--muted)]">
                <th className="px-5 py-2.5 font-medium">z-index</th>
                <th className="px-5 py-2.5 font-medium">层级名称</th>
                <th className="px-5 py-2.5 font-medium">典型应用</th>
              </tr>
            </thead>
            <tbody>
              {Z_LAYERS.map((z) => (
                <tr key={z.layer} className="border-b border-[var(--separator)] last:border-b-0">
                  <td className="px-5 py-3 font-mono text-[12px] font-semibold tabular-nums text-[#0077A8] dark:text-[#14C3FF]">
                    {z.layer}
                  </td>
                  <td className="px-5 py-3 font-medium text-[var(--foreground)]">{z.name}</td>
                  <td className="px-5 py-3 text-[var(--muted)]">{z.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
