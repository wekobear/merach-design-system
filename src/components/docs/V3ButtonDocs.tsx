import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronRight, Search } from 'lucide-react';
import { Button, Switch, type MerachButtonPreset, type MerachButtonVariant, type MerachSize } from '../merach-ui';
import { CodeBlock, Field, PropsTable, Section, Segmented } from '../MerachComponentDocs';
import { useExampleViewport } from './ExampleViewport';
import { measuredPx } from './measurements';
import './v3-button.css';

type Choice = 'default' | MerachButtonPreset;
const presets: { value: Choice; label: string }[] = [
  { value: 'default', label: '通用' }, { value: 'hero', label: '首屏' }, { value: 'bundle', label: '套餐' },
  { value: 'pdp', label: '商详正文' }, { value: 'sticky', label: '吸底' },
  { value: 'brand', label: '品牌' }, { value: 'scene', label: '场景' }, { value: 'app', label: 'App' },
  { value: 'subscribe', label: '订阅' }, { value: 'dialog', label: '弹窗' }, { value: 'nav', label: '导航' },
];
const variants: MerachButtonVariant[] = ['primary', 'brand', 'white', 'outline-white', 'secondary', 'soft', 'outline', 'ghost', 'danger'];

const showcase = [
  ['primary', '黑底主购', 'Buy now'],
  ['outline', '线框加购', 'Add to cart'],
  ['brand', '星河蓝品牌按钮', 'Shop Now'],
  ['white', '白色次按钮', 'Learn More'],
  ['outline-white', '深底描边按钮', 'Learn More'],
] as const;
const states = [
  ['default', '默认', 'Default'], ['hover', '悬停', 'Hover'], ['active', '按下', 'Active'],
  ['focus-visible', '键盘聚焦', 'Focus-visible'], ['disabled', '禁用', 'Disabled'], ['loading', '加载中', 'Loading'],
] as const;

// Read synchronously after the breakpoint changes. Continue tracking width
// changes from text, web fonts and the available space in the tray.
function trackButton(container: HTMLDivElement, publish: (values: string[]) => void) {
  const button = container.querySelector('button')!;
  const measure = () => {
    const css = getComputedStyle(button);
    publish([css.width, css.height, css.borderRadius, css.fontSize, css.lineHeight].map(measuredPx));
  };
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(button, { box: 'border-box' });
  return () => observer.disconnect();
}

function ButtonStates() {
  const { width: basis } = useExampleViewport();
  const grid = useRef<HTMLDivElement>(null);
  const [[width, height, radius], setMetrics] = useState<string[]>([]);
  useLayoutEffect(() => trackButton(grid.current!, setMetrics), [basis]);
  return (
    <section className="hero-surface button-states mv3-preview rounded-[6px] border border-[var(--merach-gray-3)]/70 p-3">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold">按钮全部状态（All States）</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">{basis === 390 ? '手机' : '桌面'} {basis} 首屏实测 · {width} × {height} · 圆角 {radius}</p>
        </div>
        <a href="#button-preview" className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-[var(--merach-primary-text)]">
          实时预览 <ArrowDown aria-hidden className="size-3.5" />
        </a>
      </div>
      <div ref={grid} className="button-state-grid">
        <div className="button-state-key" aria-hidden>
          <strong>交互状态</strong>
          {states.map(([state, label, name]) => <div key={state}>{label}<small>{name}</small></div>)}
        </div>
        {showcase.map(([variant, title, text]) => (
          <div key={variant} className="button-state-column" data-variant={variant}>
            <h4>{title}</h4>
            {states.map(([state, label, name]) => (
              <div key={state} className="button-state-cell">
                <span>{label} <small>{name}</small></span>
                <Button inert preset="hero" variant={variant} data-button-state={state}
                  disabled={state === 'disabled'} loading={state === 'loading'}>
                  {text}
                </Button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ButtonDoc() {
  const { width } = useExampleViewport();
  const phone = width === 390;
  const [choice, choose] = useState<Choice>('default');
  const [tone, setTone] = useState<MerachButtonVariant>();
  const [size, setSize] = useState<MerachSize>('md');
  const [shape, setShape] = useState<'default' | 'rounded' | 'pill'>('default');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [block, setBlock] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [metrics, setMetrics] = useState<string[]>([]);
  const tray = useRef<HTMLDivElement>(null);
  const preset = choice === 'default' ? undefined : choice;
  const options: Record<Choice, [MerachButtonVariant, string]> = {
    default: ['primary', '立即购买'],
    hero: ['primary', 'Shop Now'],
    pdp: ['primary', 'Buy now'],
    sticky: ['primary', 'Buy now'],
    bundle: ['primary', 'Add to Cart'],
    brand: phone ? ['white', 'Learn More'] : ['primary', 'Add to Cart'],
    scene: ['white', 'Learn More'],
    app: ['secondary', 'Explore Our App'],
    subscribe: ['primary', 'Submit'],
    dialog: ['primary', 'Add to Cart'],
    nav: ['ghost', '搜索'],
  };
  const variant = tone ?? options[choice][0];
  const arrow = choice === 'scene' || choice === 'app';
  const text = variant === 'outline' && (choice === 'pdp' || choice === 'sticky') ? 'Add to cart'
    : choice === 'bundle' && variant === 'white' ? 'Learn More'
    : choice === 'hero' && ['outline', 'outline-white', 'white'].includes(variant) ? 'Learn More' : options[choice][1];
  const dark = variant === 'white' || variant === 'outline-white';

  useLayoutEffect(() => trackButton(tray.current!, setMetrics), [width, choice, size, shape, variant, loading, block]);

  const props = [
    preset && `preset="${preset}"`, `variant="${variant}"`,
    !preset && size !== 'md' && `size="${size}"`,
    !preset && shape !== 'default' && `shape="${shape}"`,
    arrow && 'iconRight={<ChevronRight />}',
    choice === 'nav' && 'aria-label="搜索"',
    loading && 'loading', disabled && 'disabled', block && 'block',
  ].filter(Boolean).join(' ');
  const code = [
    choice === 'nav' && "import { Search } from 'lucide-react';",
    arrow && "import { ChevronRight } from 'lucide-react';",
    "import { Button } from '@/components/merach-ui';",
    `\n<Button ${props}>${choice === 'nav' ? '<Search aria-hidden />' : text}</Button>`,
  ].filter(Boolean).join('\n');

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <ButtonStates />
      <Section title="按钮实时预览" note="切换使用场景可查看对应控件。实测尺寸四舍五入到整数 px。">
        <div ref={tray} id="button-preview" data-button-sample={choice}
          className={'mv3-preview grid min-h-24 scroll-mt-44 grid-cols-1 justify-items-center items-center rounded-[6px] p-4 ' +
            (dark ? 'bg-[var(--merach-v3-ink)]' : preset ? 'bg-[var(--merach-v3-ice)]' : 'bg-[var(--background)]')}>
          <Button preset={preset} size={size} shape={shape} variant={variant}
            block={block} loading={loading} disabled={disabled} iconRight={arrow && <ChevronRight aria-hidden />}
            aria-label={choice === 'nav' ? text : undefined} onClick={() => setClicks(n => n + 1)}>
            {choice === 'nav' ? <Search aria-hidden /> : text}
          </Button>
        </div>
        <dl className="my-4 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-live="polite">
          {['实际宽度', '实际高度', '圆角', '字号', '行高'].map((name, i) =>
            <div key={name}>
              <dt className="text-xs text-[var(--muted)]">{name}</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums">{metrics[i] ?? '—'}</dd>
            </div>)}
        </dl>
        <div className="space-y-3 border-t border-[var(--separator)] pt-4 [&_label]:min-h-[var(--merach-v3-hit)] [&_label]:px-1">
          <Field label="使用场景">
            <Segmented options={presets} value={choice}
              onChange={value => { choose(value); setTone(undefined); setClicks(0); }} />
          </Field>
          {!preset && (
            <>
              <Field label="尺寸">
                <Segmented options={[{value:'sm',label:'sm'}, {value:'md',label:'md'}, {value:'lg',label:'lg'}]}
                  value={size} onChange={setSize} />
              </Field>
              <Field label="圆角">
                <Segmented options={[{value:'default',label:'默认'}, {value:'rounded',label:'4px'}, {value:'pill',label:'胶囊'}]}
                  value={shape} onChange={setShape} />
              </Field>
            </>
          )}
          {choice !== 'nav' && <Field label="颜色">
            <Segmented options={variants.map(value => ({ value, label: value }))} value={variant} onChange={setTone} />
          </Field>}
          <Field label="状态">
            <Switch size="sm" label="加载" checked={loading} onChange={setLoading} />
            <Switch size="sm" label="禁用" checked={disabled} onChange={setDisabled} />
            <Switch size="sm" label="撑满" checked={block} onChange={setBlock} />
          </Field>
          <p role="status" className="text-xs leading-5 text-[var(--muted)]">
            {phone ? '手机首屏 120 × 38px，点击区至少 44px。' : '桌面首屏 140 × 44px。'}
            主购悬停为 #14C3FF 蓝底黑字，线框加购悬停为黑底白字黑边。按下保持尺寸。
            {clicks > 0 && ` 已点击 ${clicks} 次，仅作演示。`}
          </p>
        </div>
      </Section>
      <CodeBlock code={code} />
      <Section title="商详购买按钮" note="正文与吸底共用主购和加购配色。长文案可换行，按钮保持最小高度。">
        <div className="mv3-preview grid gap-4">
          {(['pdp', 'sticky'] as const).map(role => (
            <div key={role} className="grid gap-2">
              <p className="text-xs">{role === 'sticky' ? '吸底' : '商详正文'} · 最低 {role === 'pdp' && !phone ? 56 : 48}px</p>
              <div className="grid grid-cols-2 gap-2">
                <Button preset={role} variant="outline" block>Add to cart</Button>
                <Button preset={role} block>Buy now</Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="首页方案 3 · 各场景按钮" note="按原型区分按钮高度与圆角。选用 preset 后，切换端会自动切换布局。">
        <div className="mv3-preview grid grid-cols-1 gap-4">
          <div className={'flex flex-wrap items-center rounded-[6px] bg-[var(--merach-v3-ice)] p-3 text-black ' + (phone ? 'gap-2' : 'gap-4')}>
            <Button preset="hero">Shop Now</Button>
            <Button preset="hero" variant="outline">Learn More</Button>
            <span className="ml-auto text-xs">首屏 · {phone ? '120 × 38' : '140 × 44'}px · 6px 圆角</span>
          </div>
          <div className="grid gap-3 rounded-[6px] bg-white p-3 text-black">
            <span className="text-xs">套餐 · {phone ? '白色次按钮 40px，黑色主按钮 38px' : '两个按钮均高 56px'} · 6px 圆角</span>
            <Button preset="bundle" variant="white" block>Learn More</Button>
            <Button preset="bundle" block>Add to Cart</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-[6px] bg-[var(--background)] p-3">
            <Button preset="scene" variant="white" iconRight={<ChevronRight />}>Learn More</Button>
            <Button preset="app" variant="secondary" iconRight={<ChevronRight />}>Explore Our App</Button>
            <Button preset="subscribe">Submit</Button>
          </div>
        </div>
      </Section>
      <PropsTable rows={[
        { name: 'preset', type: 'hero | pdp | sticky | bundle | brand | scene | app | subscribe | dialog | nav', def: '—', desc: '商详 pdp 高度至少 56 / 48px，吸底 sticky 均为 48px。两者与首屏、套餐、品牌和弹窗为 6px 圆角，场景与 App 为 4px，订阅为 8px，导航为 0px。优先于 size 和 shape。' },
        { name: 'variant', type: variants.join(' | '), def: 'primary', desc: '主购 primary 黑底悬停变蓝，线框加购 outline 白底悬停变黑。brand 保留星河蓝底黑字。' },
        { name: 'size', type: 'sm | md | lg', def: 'md', desc: '手机高度 32 / 38 / 48px。网页高度 32 / 44 / 48px。' },
        { name: 'shape', type: 'default | rounded | pill', def: 'default', desc: 'md 默认圆角 6px，sm 和 lg 为 4px。rounded 固定 4px，pill 为 200px。' },
        { name: 'loading / disabled', type: 'boolean', def: 'false', desc: '加载或禁用时阻止点击。' },
        { name: 'block', type: 'boolean', def: 'false', desc: '撑满容器宽度。' },
        { name: 'icon / iconRight', type: 'ReactNode', def: '—', desc: '前置或后置图标。' },
      ]} />
    </div>
  );
}
