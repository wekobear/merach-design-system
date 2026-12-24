import './v3/documentation.css';
import { useExamplePhone } from './docs/ExampleViewport';
import { ButtonDoc } from './docs/V3ButtonDocs';
import { SegmentedPreview, CarouselControlsPreview } from './docs/V3NavigationDocs';
import { PricePreview, TagPreview } from './docs/V3CommerceDocs';
import { InputPreview, SubscribeFormPreview } from './docs/V3SubscriptionDocs';
import React, { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Dumbbell,
  Flame,
  Search,
  Timer,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  Collapse,
  Dialog,
  Drawer,
  Empty,
  Input,
  InputNumber,
  Link,
  Pagination,
  Price,
  ProductCard,
  Progress,
  Radio,
  RadioGroup,
  Rate,
  Skeleton,
  Slider,
  Steps,
  Switch,
  Tabs,
  Tag,
  Toast,
  Tooltip,
  MERACH,
} from '@/components/merach-ui';

const ComponentDocs = lazy(() => import('./v3/ComponentDocs'));

/* ==========================================================================
 * Merach Component Docs — interactive playground + Props API + copyable TSX
 * Rendered by CatalogItemView for every implemented Molecules/Organisms key.
 * ========================================================================== */

export type MerachDocKey =
  | 'CarouselControls' | 'CardRail' | 'MediaBanner' | 'AwardStrip' | 'FeatureCard' | 'BenefitCard' | 'ReviewCard' | 'ImageHotspots' | 'BundlePicker' | 'StoreHeader' | 'StoreFooter' | 'SubscribeForm'
  | 'button' | 'link' | 'empty'
  | 'input' | 'input-number'
  | 'switch' | 'radio' | 'checkbox' | 'rate' | 'slider'
  | 'avatar' | 'badge' | 'tag' | 'progress' | 'price'
  | 'tabs' | 'breadcrumb' | 'steps' | 'pagination'
  | 'dialog' | 'alert' | 'tooltip' | 'drawer' | 'skeleton'
  | 'collapse' | 'card' | 'product-card';

/* ----------------------------- Doc framework ----------------------------- */

export interface ApiRow {
  name: string;
  type: string;
  def?: string;
  desc: string;
}

export const EvolutionNote: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex flex-wrap items-center gap-2.5">
    <span className="shrink-0 rounded-full bg-[var(--default)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--muted)]">
      NutUI / AntD → Merach
    </span>
    <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">{text}</p>
  </div>
);

export const Section: React.FC<{ title: string; note?: string; children: ReactNode; className?: string }> = ({
  title,
  note,
  children,
  className,
}) => (
  <section className={`hero-surface rounded-[6px] border border-[var(--merach-gray-3)]/70 p-5 ${className ?? ''}`}>
    <div className="mb-4">
      <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">{title}</h3>
      {note && <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted)]">{note}</p>}
    </div>
    {children}
  </section>
);

export const Preview: React.FC<{ children: ReactNode; column?: boolean; className?: string }> = ({
  children,
  column = false,
  className,
}) => (
  <div
    className={`mv3-preview flex min-h-[72px] flex-wrap items-center rounded-[6px] bg-[var(--background)] p-4 ${
      column ? 'flex-col items-stretch' : 'gap-3'
    } ${className ?? ''}`}
  >
    {children}
  </div>
);

export const Field: React.FC<{ label: string; children: ReactNode }> = ({ label, children }) => {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-wrap items-center gap-3">
      <span id={id} className="w-16 shrink-0 text-[12.5px] text-[var(--muted)]">{label}</span>
      <div className="flex min-w-0 flex-wrap items-center gap-2">{children}</div>
    </div>
  );
};

interface SegOption<T extends string> {
  value: T;
  label: string;
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: SegOption<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-[4px] bg-[var(--default)] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`min-h-11 cursor-pointer rounded-[4px] px-3 py-1 text-[12px] font-medium ${
            value === o.value
              ? 'bg-[var(--surface)] text-[var(--foreground)]'
              : 'text-[var(--foreground)]'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const ReferenceDisclosure: React.FC<{
  title: string;
  count?: number;
  children: ReactNode;
}> = ({ title, count, children }) => (
  <details className="hero-surface group min-w-0 overflow-hidden rounded-[6px] border border-[var(--merach-gray-3)]/70">
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 px-5 py-4 text-[var(--foreground)] hover:bg-[var(--default)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--merach-v3-focus)] [&::-webkit-details-marker]:hidden">
      <span className="flex flex-1 flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-sm font-semibold">{title}</span>
        {count != null && (
          <span className="rounded-full bg-[var(--default)] px-2 py-0.5 text-xs tabular-nums">{count} 项</span>
        )}
        <span className="text-xs text-[var(--muted)]">
          研发与 AI 参考 · <span className="group-open:hidden">点击展开</span><span className="hidden group-open:inline">点击收起</span>
        </span>
      </span>
      <ChevronDown aria-hidden className="size-4 shrink-0 group-open:rotate-180" />
    </summary>
    {children}
  </details>
);

export const ReferenceTable: React.FC<{
  title: string;
  count: number;
  regionLabel: string;
  children: ReactNode;
}> = ({ title, count, regionLabel, children }) => (
  <ReferenceDisclosure title={title} count={count}>
    <div role="region" aria-label={regionLabel} tabIndex={0} className="overflow-x-auto border-t border-[var(--separator)]">
      <table className="w-full min-w-[560px] text-left text-[12.5px]">
        {children}
      </table>
    </div>
  </ReferenceDisclosure>
);

export const PropsTable: React.FC<{ rows: ApiRow[]; label?: string }> = ({ rows, label }) => (
  <ReferenceTable title={`${label ?? ''}开发参数（Props API）`} count={rows.length} regionLabel="组件属性">
    <thead>
      <tr className="border-b border-[var(--separator)] text-[var(--muted)]">
        <th className="px-5 py-2.5 font-medium">属性</th>
        <th className="px-5 py-2.5 font-medium">类型</th>
        <th className="px-5 py-2.5 font-medium">默认值</th>
        <th className="px-5 py-2.5 font-medium">说明</th>
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.name} className="border-b border-[var(--separator)] last:border-b-0 align-top">
          <td className="px-5 py-2.5 font-medium text-[var(--foreground)]">{r.name}</td>
          <td className="px-5 py-2.5 font-mono text-[11.5px] leading-relaxed text-[#0369A1] dark:text-[#14C3FF]">
            {r.type}
          </td>
          <td className="px-5 py-2.5 font-mono text-[11.5px] tabular-nums text-[var(--muted)]">{r.def ?? '—'}</td>
          <td className="px-5 py-2.5 leading-relaxed text-[var(--muted)]">{r.desc}</td>
        </tr>
      ))}
    </tbody>
  </ReferenceTable>
);

export const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
  const [feedback, setFeedback] = useState<{ copied: boolean }>();
  const request = useRef(0);
  useEffect(() => () => { request.current += 1; }, [code]);
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(undefined), 1600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const copy = async () => {
    const id = ++request.current;
    let copied = false;
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      // The code remains available for manual selection and copying.
    }
    if (request.current === id) setFeedback({ copied });
  };
  return (
    <ReferenceDisclosure title="用法示例 · TSX">
      <div className="flex items-center justify-end gap-3 border-t border-[var(--separator)] px-5 pt-3">
        <span role="status" className="text-xs text-[var(--muted)]">
          {feedback && (feedback.copied ? '已复制' : '复制失败，可手动选择代码复制')}
        </span>
        <button
          type="button"
          onClick={copy}
          className="hero-pill inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium"
        >
          {feedback?.copied ? <Check className="h-3.5 w-3.5 text-[#066A50] dark:text-[#08D994]" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
          <span>复制</span>
        </button>
      </div>
      <pre tabIndex={0} aria-label="TSX 示例代码" className="overflow-x-auto px-5 pb-4 pt-2 font-mono text-[12px] leading-relaxed text-[var(--foreground)]">
        <code>{code}</code>
      </pre>
    </ReferenceDisclosure>
  );
};

export const DocShell: React.FC<{
  intro: string;
  evolution: string;
  api: ApiRow[];
  code: string;
  afterCode?: ReactNode;
  children: ReactNode;
}> = ({ intro, evolution, api, code, afterCode, children }) => (
  <div className="space-y-5">
    <p className="text-[14.5px] leading-relaxed text-[var(--foreground)]/85">{intro}</p>
    <EvolutionNote text={evolution} />
    <div className="space-y-4">{children}</div>
    <CodeBlock code={code} />
    {afterCode}
    <PropsTable rows={api} />
  </div>
);

/* -------------------------------- Link ----------------------------------- */

const LinkDoc: React.FC = () => (
  <DocShell
    intro="浅底功能链接使用 #0077A8，悬停时改为 #006B99 并添加下划线。两态在白底上均达到普通文字 4.5∶1。"
    evolution="保留 NutUI Link 的内嵌语义，同步官网 --primary-text (#0077A8) 对比度约束与外链 ArrowUpRight 图标规范。"
    api={[
      { name: 'preset', type: "'app' | 'hero'", def: '—', desc: '首屏跳转宽随文案，内描边。桌面高 46px，间距 16px，手机高 38px，间距 8px。App 下载入口，手机 228 × 48px，桌面 258 × 56px，圆角 4px，自带右箭头。' },
      { name: 'variant', type: `'default' | 'brand' | 'quiet'`, def: `'default'`, desc: 'default 带下划线正文链接；brand 官网青蓝 #0077A8；quiet 辅助灰 #5F646A' },
      { name: 'standalone', type: 'boolean', def: 'false', desc: '独立文字操作的链接本体至少 44 × 44px。正文随句链接保持默认，Hero 和 App 预设沿用各自尺寸。' },
      { name: 'underline', type: 'boolean', def: '按变体', desc: '普通 default 文链默认常显下划线，brand 和 quiet 默认悬停或聚焦时显示' },
      { name: 'external', type: 'boolean', def: 'false', desc: '新窗口打开并追加外链图标与 noreferrer' },
      { name: 'href / onClick / …', type: 'AnchorHTMLAttributes', def: '—', desc: '透传原生锚点属性' },
    ]}
    code={`import { Link } from '@/components/merach-ui';

<div className="mv3-hero-links">
  <Link preset="hero" href="#shop">Shop Now</Link>
  <Link preset="hero" href="#details">Learn More</Link>
</div>
<Link preset="app" href="#downloads">Explore Our App</Link>
<Link href="#params">查看完整参数表</Link>
<Link variant="brand" href="/courses/hiit">HIIT 燃脂课程包</Link>
<Link variant="quiet" href="#policy">配送与安装政策</Link>
<Link standalone external href="https://www.merach.com" variant="brand">前往 MERACH 官网</Link>`}
  >
    <Section title="首屏跳转 · Hero" note="宽度随文字变化，描边向内。桌面高 46px、净距 16px，手机高 38px、净距 8px，命中区至少 44px 高。">
      <div className="mv3-preview mv3-hero-links items-center justify-center rounded-[6px] bg-[var(--merach-v3-ice)] p-4">
        <Link preset="hero" href="#merach-link-downloads">Shop Now</Link>
        <Link preset="hero" href="#merach-link-specs">Learn More</Link>
      </div>
      <div className="mt-3 flex items-center gap-4 text-sm">
        <Link standalone variant="brand" href="#merach-link-specs">View specifications</Link>
        <span className="text-xs text-[var(--muted)]">#0077A8 → #006B99</span>
      </div>
    </Section>
    <Section title="App 下载入口" note="保留原生链接。点击后跳转到本页的下载说明。">
      <Link preset="app" href="#merach-link-downloads">Explore Our App</Link>
    </Section>
    <Section title="链接变体">
      <Preview>
        <span className="text-[14px] text-[var(--foreground)]">
          Merach Q1S 划船机支持
          <Link href="#merach-link-magnetic" variant="brand" className="ml-1">全亚稳磁阻系统</Link>
          ，参数详见
          <Link href="#merach-link-specs" className="mx-1">完整参数表</Link>
          或
          <Link href="#merach-link-policy" variant="quiet" className="ml-1">退换政策</Link>
        </span>
        <Link standalone external href="https://www.merach.com" variant="brand">
          前往 MERACH 官网
        </Link>
      </Preview>
      <dl className="mt-4 space-y-2 text-sm">
        <div id="merach-link-downloads" tabIndex={-1}><dt className="font-medium">App 下载说明</dt><dd className="text-[var(--muted)]">本地跳转示例，接入时将 href 替换为下载地址。</dd></div>
        <div id="merach-link-magnetic" tabIndex={-1}><dt className="font-medium">全亚稳磁阻系统</dt><dd className="text-[var(--muted)]">通过磁阻调节划船阻力。</dd></div>
        <div id="merach-link-specs" tabIndex={-1}><dt className="font-medium">完整参数表</dt><dd className="text-[var(--muted)]">32 档磁阻 · 旗舰黑</dd></div>
        <div id="merach-link-policy" tabIndex={-1}><dt className="font-medium">退换政策</dt><dd className="text-[var(--muted)]">在订单详情中查看适用的退换说明。</dd></div>
      </dl>
    </Section>
  </DocShell>
);

/* -------------------------------- Empty ---------------------------------- */

const EmptyDoc: React.FC = () => (
  <DocShell
    intro="空状态占位：课程搜索无结果、设备列表加载失败、订单网络异常等场景统一使用柔和圆形图标位 + 标题 + 描述 + 行动按钮。"
    evolution="继承 NutUI Empty 的 status 语义（default / search / network / error），图标语言换为 lucide 线性图标与 HeroUI 柔和灰底圆。"
    api={[
      { name: 'status', type: `'default' | 'search' | 'network' | 'error'`, def: `'default'`, desc: '预设图标语义：收件箱 / 搜索 / 断网 / 警示' },
      { name: 'title', type: 'string', def: '—', desc: '主标题，14.5px 半粗' },
      { name: 'description', type: 'string', def: '—', desc: '辅助说明，最大宽度 300px' },
      { name: 'action', type: 'ReactNode', def: '—', desc: '行动插槽，通常放置 Merach Button' },
      { name: 'image', type: 'ReactNode', def: '—', desc: '自定义插画，替换默认图标' },
    ]}
    code={`import { Button, Empty } from '@/components/merach-ui';

<Empty
  status="search"
  title="未找到匹配课程"
  description="换个关键词试试，例如「HIIT 燃脂」或「睡前拉伸」。"
  action={<Button variant="primary" size="sm">重置筛选</Button>}
/>

<Empty status="network" title="网络连接中断" description="请检查 Wi-Fi 或蓝牙后重新同步设备数据。" />`}
  >
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Section title="搜索为空">
        <Preview>
          <Empty
            status="search"
            title="未找到匹配课程"
            description="换个关键词试试，例如「HIIT 燃脂」或「睡前拉伸」。"
            action={<Button variant="primary" size="sm">重置筛选</Button>}
            className="w-full"
          />
        </Preview>
      </Section>
      <Section title="网络异常">
        <Preview>
          <Empty
            status="network"
            title="设备连接中断"
            description="请检查 Wi-Fi 或蓝牙后重新同步 MERACH 设备数据。"
            action={<Button variant="outline" size="sm">重新连接</Button>}
            className="w-full"
          />
        </Preview>
      </Section>
    </div>
  </DocShell>
);

/* -------------------------------- Input ---------------------------------- */

const InputDoc: React.FC = () => {
  const [keyword, setKeyword] = useState('划船机');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [shape, setShape] = useState<'default' | 'pill'>('default');
  const [clearable, setClearable] = useState(true);
  const [showCount, setShowCount] = useState(true);
  const [status, setStatus] = useState<'default' | 'error' | 'success'>('default');

  return (
    <DocShell
      intro="独立输入控件为 4px 圆角，Form 内的输入框和首页订阅为 8px。搜索和旧版订阅可显式使用 200px 胶囊。"
      evolution="沿用 NutUI Input 的 clearable / maxLength / showCount / prefix / suffix / status API，新增 shape='default' | 'pill' 完整覆盖官网表单与搜索/订阅栏。"
      api={[
        { name: 'preset', type: "'subscribe'", def: '—', desc: '订阅输入框，手机高 53px，桌面高 60px，圆角 8px。优先于 size 和 shape。' },
        { name: 'value / defaultValue / onChange', type: 'string · (v: string) => void', def: `'—'`, desc: '受控 / 非受控值' },
        { name: 'shape', type: `'default' | 'pill'`, def: `'default'`, desc: '独立 4px，Form 内 8px，pill 为 200px 官网搜索/订阅胶囊（#F9F8F5 底）' },
        { name: 'size', type: `'sm' | 'md' | 'lg'`, def: `'md'`, desc: '高度 36 / 40 / 44px' },
        { name: 'clearable', type: 'boolean', def: 'false', desc: '有内容时展示清空按钮' },
        { name: 'maxLength / showCount', type: 'number · boolean', def: '—', desc: '字数上限与右下角计数（tabular-nums）' },
        { name: 'prefix / suffix', type: 'ReactNode', def: '—', desc: '前后置插槽（搜索图标、单位等）' },
        { name: 'status', type: `'default' | 'error' | 'success'`, def: `'default'`, desc: '校验态描边颜色（错误使用 #E53935）' },
        { name: 'helperText', type: 'string', def: '—', desc: '校验提示文案，随 status 变色' },
        { name: 'label', type: 'string', def: '—', desc: '上方字段标签' },
        { name: 'disabled / readOnly', type: 'boolean', def: 'false', desc: '禁用与只读（只读使用柔灰底）' },
      ]}
      code={`import { Input } from '@/components/merach-ui';

// 独立控件（4px 圆角）
<Input label="收件人姓名" placeholder="请输入姓名" clearable />

// 官网搜索弹窗 / 旧版订阅栏（200px 胶囊 + #F9F8F5 底）
<Input
  shape="pill"
  placeholder="Search equipment, courses..."
  prefix={<Search className="h-4 w-4" />}
  clearable
  value={keyword}
  onChange={setKeyword}
/>`}
    >
      <Section title="实时调试">
        <Preview column>
          <Input
            label="课程搜索"
            size={size}
            shape={shape}
            clearable={clearable}
            showCount={showCount}
            maxLength={20}
            status={status}
            helperText={status === 'error' ? '关键词过短，请至少输入 2 个字符' : status === 'success' ? '找到 24 门匹配课程' : undefined}
            prefix={<Search className="h-4 w-4" />}
            placeholder="输入课程名称或教练"
            value={keyword}
            onChange={setKeyword}
          />
        </Preview>
        <div className="mt-4 space-y-2.5">
          <Field label="shape">
            <Segmented
              options={[
                { value: 'default', label: 'default (4px)' },
                { value: 'pill', label: 'pill (200px)' },
              ]}
              value={shape}
              onChange={setShape}
            />
          </Field>
          <Field label="size">
            <Segmented
              options={[
                { value: 'sm', label: 'sm' },
                { value: 'md', label: 'md' },
                { value: 'lg', label: 'lg' },
              ]}
              value={size}
              onChange={setSize}
            />
          </Field>
          <Field label="status">
            <Segmented
              options={[
                { value: 'default', label: 'default' },
                { value: 'error', label: 'error' },
                { value: 'success', label: 'success' },
              ]}
              value={status}
              onChange={setStatus}
            />
          </Field>
          <Field label="开关">
            <Switch size="sm" label="clearable" checked={clearable} onChange={setClearable} />
            <Switch size="sm" label="showCount" checked={showCount} onChange={setShowCount} />
          </Field>
        </div>
      </Section>
    </DocShell>
  );
};

/* ----------------------------- InputNumber -------------------------------- */

const InputNumberDoc: React.FC = () => {
  const [resistance, setResistance] = useState(8);
  const [weight, setWeight] = useState(64.5);

  return (
    <DocShell
      intro="数字步进器：Q1S 磁阻 32 档、体重 0.5kg 步进等场景；按十进制精度步进，支持键盘 ↑/↓ 与边界禁用，数值一律 Inter tabular-nums。"
      evolution="字段外框采用 4px 圆角，步进按钮位于两端。digits 默认由步长和边界的小数精度决定。"
      api={[
        { name: 'preset', type: 'bag', def: '—', desc: '购物袋的加减按钮均为 44px，数量只读。' },
        { name: 'decreaseLabel / increaseLabel', type: 'string', def: '减少 / 增加', desc: '两个操作的无障碍名称' },
        { name: 'value / defaultValue / onChange', type: 'number', def: '—', desc: '受控 / 非受控数值' },
        { name: 'min / max', type: 'number', def: '0 / 9999', desc: '数值边界，越界按钮禁用' },
        { name: 'step', type: 'number', def: '1', desc: '步进幅度（支持 0.5）' },
        { name: 'digits', type: 'number', def: '随步长与边界', desc: '固定小数精度' },
        { name: 'unit', type: 'string', def: '—', desc: '右侧单位（kg / 档 / min）' },
        { name: 'size', type: `'sm' | 'md' | 'lg'`, def: `'md'`, desc: '高度三档' },
        { name: 'disabled / readOnly', type: 'boolean', def: 'false', desc: '禁用与只读' },
        { name: 'ariaLabel', type: 'string', def: '—', desc: '无障碍标签' },
      ]}
      code={`import { InputNumber } from '@/components/merach-ui';

<InputNumber preset="bag" defaultValue={1} ariaLabel="购物袋数量" />

<InputNumber
  value={resistance}
  onChange={setResistance}
  min={1} max={32} step={1}
  unit="档"
  ariaLabel="阻力档位"
/>

<InputNumber value={weight} onChange={setWeight} min={20} max={200} step={0.5} digits={1} unit="kg" />`}
    >
      <Section title="购物袋数量" note="加减按钮 44 × 44px，组合框圆角 4px。仅本地演示。">
        <InputNumber preset="bag" defaultValue={1} ariaLabel="购物袋数量" />
      </Section>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Section title="阻力档位 · 1–32" note="Q1S 全亚稳磁阻 32 档">
          <Preview>
            <InputNumber value={resistance} onChange={setResistance} min={1} max={32} step={1} unit="档" ariaLabel="阻力档位" />
          </Preview>
        </Section>
        <Section title="体重 · 0.5kg 步进" note="digits=1 精度安全">
          <Preview>
            <InputNumber value={weight} onChange={setWeight} min={20} max={200} step={0.5} digits={1} unit="kg" ariaLabel="体重" />
          </Preview>
        </Section>
      </div>
    </DocShell>
  );
};

/* -------------------------------- Switch ---------------------------------- */

const SwitchDoc: React.FC = () => {
  const [autoPair, setAutoPair] = useState(true);
  const [heartRate, setHeartRate] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <DocShell
      intro="开关：开启态使用星河蓝轨道 + 白色滑块弹性位移（cubic-bezier(0.22,1,0.36,1)），支持 loading 异步态与 NutUI 式 label / description 行布局。"
      evolution="保留 NutUI Switch 的 checked / loading / label API，视觉从方角轨道升级为 HeroUI 全圆角轨道并加入按压回弹。"
      api={[
        { name: 'checked / defaultChecked / onChange', type: 'boolean · (v: boolean) => void', def: '—', desc: '受控 / 非受控开关值' },
        { name: 'loading', type: 'boolean', def: 'false', desc: '滑块内嵌旋转图标并锁定交互' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '禁用态（透明度 45%）' },
        { name: 'size', type: `'sm' | 'md'`, def: `'md'`, desc: '轨道 36×20 / 44×24' },
        { name: 'label / description', type: 'ReactNode', def: '—', desc: '右侧主文案与辅助说明' },
        { name: 'role', type: `'switch'`, def: '—', desc: '内置 ARIA switch 角色与 aria-checked' },
      ]}
      code={`import { Switch } from '@/components/merach-ui';

<Switch
  checked={autoPair}
  onChange={setAutoPair}
  label="蓝牙自动配对"
  description="启动 App 时自动连接已绑定的 MERACH 设备"
/>

<Switch size="sm" checked={heartRate} onChange={setHeartRate} label="实时心率广播" />`}
    >
      <Section title="设备设置场景">
        <Preview column>
          <Switch
            checked={autoPair}
            onChange={setAutoPair}
            label="蓝牙自动配对"
            description="启动 App 时自动连接已绑定的 MERACH 设备"
          />
          <Switch
            checked={heartRate}
            onChange={setHeartRate}
            label="实时心率广播"
            description="训练中将心率数据投射到大屏与课程排行"
          />
          <Switch loading checked label="固件同步中" description="正在同步 v2.3.1 固件，请保持设备通电" />
          <Switch disabled label="离线模式" description="设备不在身边时无法开启" />
        </Preview>
        <div className="mt-4">
          <Field label="loading">
            <Switch size="sm" ariaLabel="加载状态" checked={loading} onChange={setLoading} />
          </Field>
        </div>
      </Section>
    </DocShell>
  );
};

/* -------------------------------- Radio ----------------------------------- */

const kits = ['S26 Aura Bike', 'NovaRow 950', 'T12 Treadmill'];

function BundleOptions({ value, onChange, showCount }: { value: string; onChange: (kit: string) => void; showCount?: boolean }) {
  return (
    <RadioGroup variant="bundle" bundleLayout="list" ariaLabel="Choose a bundle"
      selectedCount={showCount ? (value ? '1 selected' : '0 selected') : undefined} value={value} onChange={onChange}>
      {kits.map(kit => <Radio key={kit} value={kit} amount="$399">{kit}</Radio>)}
    </RadioGroup>
  );
}

const RadioDoc: React.FC = () => {
  const [tier, setTier] = useState('2');
  const [kit, setKit] = useState(kits[0]);
  const phone = useExamplePhone();
  const [goal, setGoal] = useState('fat');
  const [plan, setPlan] = useState('8w');

  return (
    <DocShell
      intro="套餐单选支持档位网格和列表。点击整行或使用方向键切换，方形勾选标记表示当前选择。"
      evolution="对齐 NutUI RadioGroup 的 direction / value / onChange API，新增 pill 分段选择变体以承接 HeroUI 分段控件质感。"
      api={[
        { name: 'value / defaultValue / onChange', type: 'unknown · (v: unknown) => void', def: '—', desc: 'RadioGroup 受控 / 非受控值' },
        { name: 'direction', type: `'horizontal' | 'vertical'`, def: `'horizontal'`, desc: '排布方向' },
        { name: 'variant', type: `'dot' | 'pill' | 'bundle'`, def: `'dot'`, desc: '圆点、胶囊或套餐选项' },
        { name: 'bundleLayout', type: "'tiers' | 'list'", def: "'tiers'", desc: 'tiers 为档位网格，list 为机型与套餐整行单选。手机列表行最小高度 76px，间距 8px。' },
        { name: 'selectedCount', type: 'ReactNode', def: '—', desc: '套餐列表标题右侧的本地化计数，由调用方提供。' },
        { name: 'tierLabel / amount', type: 'ReactNode', def: '—', desc: '传给 Radio 的档位名称和价格。' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '整组禁用（Radio 级也可单独禁用）' },
        { name: 'ariaLabel', type: 'string', def: '—', desc: 'radiogroup 无障碍标签' },
      ]}
      code={`import { Radio, RadioGroup } from '@/components/merach-ui';

<RadioGroup variant="bundle" bundleLayout="list" ariaLabel="Choose a bundle"
  defaultValue="s26" selectedCount="1 selected">
  <Radio value="s26" amount="$399">S26 Aura Bike</Radio>
  <Radio value="nova" amount="$399">NovaRow 950</Radio>
</RadioGroup>

<RadioGroup variant="bundle" defaultValue="2" ariaLabel="套餐">
  <Radio value="1" tierLabel="Standard" amount="$399">Corner Gym</Radio>
  <Radio value="2" tierLabel="Essential" amount="$399">Corner Gym</Radio>
</RadioGroup>

<RadioGroup value={goal} onChange={setGoal} direction="horizontal" ariaLabel="训练目标">
  <Radio value="fat">减脂</Radio>
  <Radio value="muscle">增肌</Radio>
  <Radio value="shape">塑形</Radio>
</RadioGroup>

<RadioGroup variant="pill" value={plan} onChange={setPlan}>
  <Radio value="4w">4 周</Radio>
  <Radio value="8w">8 周</Radio>
  <Radio value="12w">12 周</Radio>
</RadioGroup>`}
    >
      <Section className="mv3-doc-control" title="机型与套餐 · 整行单选"
        note={`当前选择 ${kit}。${phone ? '手机套餐行 358 × 76px，净距 8px，圆角 6px。' : '桌面使用内联列表。'}点击整行或用方向键切换，选中底色 #F5FBFF。`}>
        <div className={phone ? 'relative left-1/2 w-[min(358px,100vw-32px)] -translate-x-1/2' : 'mx-auto max-w-[528px]'}>
          <BundleOptions value={kit} onChange={setKit} showCount />
        </div>
      </Section>
      <Section className="mv3-doc-control" title="套餐档位 · bundle"
        note={`已选择第 ${tier} 档。${phone ? '手机深底示例，标记 16px，档位间距 4px。' : '桌面方形标记 20px，档位间距 8px。'}`}>
        <div className="mv3-preview mv3-tier-preview">
          <RadioGroup className={phone ? 'mx-auto max-w-[326px]' : 'mx-auto max-w-[528px]'} variant="bundle" value={tier} onChange={setTier} ariaLabel="套餐档位">
            {['Standard', 'Essential', 'Standard'].map((label, i) =>
              <Radio key={i} value={String(i+1)} tierLabel={label} amount="$399" ariaLabel={`${label} · ${i+1}`}>Corner Gym</Radio>)}
          </RadioGroup>
        </div>
      </Section>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Section title="dot 变体 · 训练目标">
          <Preview>
            <RadioGroup value={goal} onChange={setGoal} direction="vertical" ariaLabel="训练目标">
              <Radio value="fat">减脂燃脂</Radio>
              <Radio value="muscle">增肌力量</Radio>
              <Radio value="shape">塑形线条</Radio>
              <Radio value="rehab" disabled>运动康复（即将上线）</Radio>
            </RadioGroup>
          </Preview>
        </Section>
        <Section title="pill 变体 · 计划时长">
          <Preview>
            <RadioGroup variant="pill" value={plan} onChange={setPlan} ariaLabel="计划时长">
              <Radio value="4w">4 周</Radio>
              <Radio value="8w">8 周</Radio>
              <Radio value="12w">12 周</Radio>
            </RadioGroup>
          </Preview>
        </Section>
      </div>
    </DocShell>
  );
};

/* ------------------------------- Checkbox --------------------------------- */

const CheckboxDoc: React.FC = () => {
  const [parts, setParts] = useState<Array<string | number>>(['arms', 'core']);
  const [all, setAll] = useState<Array<string | number>>(['a']);
  const [maxChecked, setMaxChecked] = useState<Array<string | number>>(['q1s']);

  return (
    <DocShell
      intro="复选框：星河蓝选中底 + 暗色对勾（图形对比度 ≥ 3:1），支持 indeterminate 半选与 max 可选上限（超出项自动禁用）。"
      evolution="保留 NutUI CheckboxGroup 的 value 数组 / max / indeterminate API，方框升级为 6px 圆角、18px 触控图形。"
      api={[
        { name: 'value / defaultValue / onChange', type: 'Array<string | number>', def: `[]`, desc: 'CheckboxGroup 选中值数组' },
        { name: 'max', type: 'number', def: '—', desc: '可选上限，达到上限后未选项禁用' },
        { name: 'indeterminate', type: 'boolean', def: 'false', desc: '半选态（横杠图形）' },
        { name: 'direction', type: `'horizontal' | 'vertical'`, def: `'vertical'`, desc: '排布方向' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '禁用（组级或项级）' },
        { name: 'checked / defaultChecked / onChange', type: 'boolean', def: '—', desc: '独立使用时的受控态' },
      ]}
      code={`import { Checkbox, CheckboxGroup } from '@/components/merach-ui';

<CheckboxGroup value={parts} onChange={setParts} direction="horizontal" max={3} ariaLabel="训练部位">
  <Checkbox value="arms">手臂</Checkbox>
  <Checkbox value="core">核心</Checkbox>
  <Checkbox value="legs">腿部</Checkbox>
  <Checkbox value="back">背部</Checkbox>
</CheckboxGroup>

<Checkbox indeterminate={all.length > 0 && all.length < 3} checked={all.length === 3} onChange={toggleAll}>全选课程</Checkbox>`}
    >
      <Section title="训练部位 · max 3">
        <Preview>
          <CheckboxGroup value={parts} onChange={setParts} direction="vertical" max={3} ariaLabel="训练部位">
            <Checkbox value="arms">手臂塑形</Checkbox>
            <Checkbox value="core">核心燃脂</Checkbox>
            <Checkbox value="legs">下肢力量</Checkbox>
            <Checkbox value="back">背部拉伸</Checkbox>
          </CheckboxGroup>
        </Preview>
      </Section>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Section title="半选态 · 全选课程">
          <Preview>
            <Checkbox
              indeterminate={all.length > 0 && all.length < 3}
              checked={all.length === 3}
              onChange={(c) => setAll(c ? ['a', 'b', 'c'] : [])}
            >
              全选课程
            </Checkbox>
            <CheckboxGroup value={all} onChange={setAll} ariaLabel="课程">
              <Checkbox value="a">燃脂训练</Checkbox>
              <Checkbox value="b">力量训练</Checkbox>
              <Checkbox value="c">睡前拉伸</Checkbox>
            </CheckboxGroup>
          </Preview>
        </Section>
        <Section title="机型多选 · max 1（演示禁用上限）">
          <Preview>
            <CheckboxGroup value={maxChecked} onChange={setMaxChecked} direction="vertical" max={1} ariaLabel="机型">
              <Checkbox value="q1s">Merach Q1S 划船机</Checkbox>
              <Checkbox value="p16">Merach P16 椭圆机</Checkbox>
            </CheckboxGroup>
          </Preview>
        </Section>
      </div>
    </DocShell>
  );
};

/* --------------------------------- Rate ----------------------------------- */

const RateDoc: React.FC = () => {
  const [rating, setRating] = useState(4.5);
  const [allowHalf, setAllowHalf] = useState(true);

  return (
    <DocShell
      intro="评分：星河蓝星级（品牌 ≤6% 纪律下的指标高亮用法），支持 0.5 半星精确选择、只读展示与键盘 ←/→ 调节，数值 tabular-nums。"
      evolution="保留 NutUI Rate 的 count / allowHalf / readOnly / disabled API，图标由黄色星升级为 Merach 星河蓝并加入 hover 缩放微反馈。"
      api={[
        { name: 'preset', type: 'review', def: '—', desc: '照片上的白色星级，默认只读。' },
        { name: 'value / defaultValue / onChange', type: 'number', def: '—', desc: '受控 / 非受控评分' },
        { name: 'count', type: 'number', def: '5', desc: '星级数量' },
        { name: 'allowHalf', type: 'boolean', def: 'false', desc: '半星选择（指针左半区触发）' },
        { name: 'readOnly', type: 'boolean', def: 'false', desc: '只读展示（商品卡片场景）' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '禁用（透明度 50%）' },
        { name: 'size', type: `'sm' | 'md' | 'lg'`, def: `'md'`, desc: '16 / 20 / 28px 星形' },
        { name: 'ariaLabel', type: 'string', def: `'评分'`, desc: 'slider 角色无障碍标签' },
      ]}
      code={`import { Rate } from '@/components/merach-ui';

<Rate preset="review" value={5} />

<Rate value={rating} onChange={setRating} allowHalf />
<Rate value={4.5} readOnly size="sm" ariaLabel="Q1S 划船机评分" />`}
    >
      <Section title="评价卡星级" note="五星在手机上为 55 × 9px，桌面为 65 × 11px。">
        <div className="rounded-[var(--merach-radius-card)] bg-[var(--merach-v3-ink)] p-5">
          <Rate preset="review" value={5} />
        </div>
      </Section>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Section title="交互评分">
          <Preview>
            <div className="flex items-center gap-2.5">
              <Rate value={rating} onChange={setRating} allowHalf={allowHalf} ariaLabel="训练体验评分" />
              <span className="text-[13px] font-semibold tabular-nums text-[var(--foreground)]">
                {rating.toFixed(1)}
              </span>
            </div>
            <Switch size="sm" label="allowHalf" checked={allowHalf} onChange={setAllowHalf} />
          </Preview>
        </Section>
        <Section title="只读展示">
          <Preview>
            <Rate value={4.5} readOnly size="sm" ariaLabel="Q1S 划船机评分" />
            <Rate value={5} readOnly ariaLabel="P16 椭圆机评分" />
            <Rate value={3} readOnly disabled ariaLabel="评分不可用" />
          </Preview>
        </Section>
      </div>
    </DocShell>
  );
};

/* -------------------------------- Slider ---------------------------------- */

const SliderDoc: React.FC = () => {
  const [resistance, setResistance] = useState(12);
  const [duration, setDuration] = useState(30);

  return (
    <DocShell
      intro="滑块：Pointer Events 拖拽 + 键盘 ↑/↓/Home/End 全可访问；填充默认星河蓝（阻力档位、燃脂时长等训练参数高亮），支持档位 marks 刻度。"
      evolution="沿用 NutUI Range 的 min / max / step / value 语义，收敛为单值 Slider 并补全 showValue / unit / marks 档位展示。"
      api={[
        { name: 'value / defaultValue / onChange', type: 'number', def: '—', desc: '受控 / 非受控数值' },
        { name: 'min / max / step', type: 'number', def: '0 / 100 / 1', desc: '数值范围与步进' },
        { name: 'showValue', type: 'boolean', def: 'false', desc: '右侧数值气泡（tabular-nums）' },
        { name: 'unit', type: 'string', def: '—', desc: '数值单位（档 / min / km/h）' },
        { name: 'marks', type: 'number[] | Record<number, string>', def: '—', desc: '刻度标签' },
        { name: 'color', type: 'string', def: `'#14C3FF'`, desc: '填充色（五色性能色板）' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '禁用态' },
        { name: 'ariaLabel', type: 'string', def: '—', desc: 'slider 无障碍标签' },
      ]}
      code={`import { Slider } from '@/components/merach-ui';

<Slider
  value={resistance} onChange={setResistance}
  min={1} max={32} step={1}
  showValue unit="档"
  marks={{ 1: '热身', 16: '燃脂', 32: '冲刺' }}
  ariaLabel="阻力档位"
/>`}
    >
      <Section title="阻力档位 · 1–32 档" note="marks：热身 / 燃脂 / 冲刺">
        <div className="px-1 pt-4 pb-5">
          <Slider
            value={resistance}
            onChange={setResistance}
            min={1}
            max={32}
            step={1}
            showValue
            unit="档"
            marks={{ 1: '热身', 16: '燃脂', 32: '冲刺' }}
            ariaLabel="阻力档位"
          />
        </div>
      </Section>
      <Section title="课程时长 · 5–90 min" note="燃脂暖橙填充 + 圆点刻度">
        <div className="px-1 pt-4 pb-2">
          <Slider
            value={duration}
            onChange={setDuration}
            min={5}
            max={90}
            step={5}
            showValue
            unit="min"
            marks={[5, 30, 60, 90]}
            color={MERACH.warm}
            ariaLabel="课程时长"
          />
        </div>
      </Section>
    </DocShell>
  );
};

/* --------------------------------- Price ---------------------------------- */

const PriceDoc: React.FC = () => (
  <DocShell
    intro="金额的整数和小数同字号，独立使用时也采用 tabular-nums。支持千分位、划线原价与促销标签插槽。"
    evolution="对齐 NutUI Price 的 price / digits / thousands / size / symbol API，新增 tone（brand/promo）与 tag 插槽以承接 Merach 促销版面。"
    api={[
      { name: 'preset', type: "'bundle' | 'pdp' | 'sticky'", def: '—', desc: '套餐 21 / 28 / 24px，商详正文 28 / 28 / 24px，吸底 22 / 22 / 20px（PC 1440 / PC 1920 / MO 390）。' },
      { name: 'price / originalPrice', type: 'number | string', def: '—', desc: '现价与划线原价' },
      { name: 'symbol', type: 'string', def: `'¥'`, desc: '货币符号' },
      { name: 'digits', type: 'number', def: '2', desc: '小数位数' },
      { name: 'thousands', type: 'boolean', def: 'true', desc: '千分位分组' },
      { name: 'size', type: `'sm' | 'md' | 'lg' | 'xl'`, def: `'md'`, desc: '15 / 19 / 25 / 32px 整数主字号' },
      { name: 'tone', type: `'default' | 'brand' | 'promo'`, def: `'default'`, desc: 'brand 星河蓝（AA 深化），promo 燃脂暖橙' },
      { name: 'aria-live', type: "'polite' | 'assertive' | 'off'", def: '—', desc: '动态合计建议设为 polite，静态价格默认不播报。' },
      { name: 'tag', type: 'ReactNode', def: '—', desc: '促销标签插槽（建议 Merach Tag）' },
    ]}
    code={`import { Price, Tag } from '@/components/merach-ui';

<Price preset="pdp" price={399.99} symbol="$" />
<Price preset="sticky" price={399.99} symbol="$" />
<Price price={2499} originalPrice={3299} size="xl" tone="promo"
  tag={<Tag intent="danger" variant="solid" size="sm">限时直降 800</Tag>} />

<Price price={169} digits={0} size="sm" tone="brand" />`}
    >
      <Section title="商品价格组合">
        <Preview column>
          <Price
            price={2499}
            originalPrice={3299}
            size="xl"
            tone="promo"
            tag={
              <Tag intent="warning" variant="solid" size="sm">
                限时直降 800
              </Tag>
            }
          />
          <Price price={6999} originalPrice={7999} size="lg" tag={<Tag intent="brand" variant="soft" size="sm">P16 椭圆机</Tag>} />
          <Price price={169} digits={0} size="sm" tone="brand" />
          <Price price={49.9} size="md" />
        </Preview>
      </Section>
    </DocShell>
  );

/* ---------------------------------- Tag ----------------------------------- */

const TagDoc: React.FC = () => {
  const [visible, setVisible] = useState(true);

  return (
    <DocShell
      intro="标签：对齐官网规范默认 4px 利落徽标圆角（.featured-badge），同时支持 200px 胶囊形态用于搜索推荐词；brand 实底配纯黑字（10.3:1 AAA），danger 实底配纯白字。"
      evolution="保留 NutUI Tag 的 variant / closeable / size API，新增 shape='default' | 'pill' 区分商品角标与搜索胶囊标签。"
      api={[
        { name: 'preset', type: "'savings' | 'discount'", def: '—', desc: '节省金额圆角 6px，图片折扣圆角 4px。' },
        { name: 'variant', type: `'solid' | 'soft' | 'outline'`, def: `'soft'`, desc: '实底 / 柔和淡底 / 描边' },
        { name: 'intent', type: `'default' | 'brand' | 'success' | 'warning' | 'danger' | 'info'`, def: `'default'`, desc: '意图色（映射运动性能色板）' },
        { name: 'shape', type: `'default' | 'pill'`, def: `'default'`, desc: 'default 4px 商品角标；pill 200px 搜索推荐词胶囊' },
        { name: 'size', type: `'sm' | 'md'`, def: `'md'`, desc: '高度 22 / 26px' },
        { name: 'closeable / onClose', type: 'boolean · () => void', def: 'false', desc: '关闭按钮与回调' },
        { name: 'icon', type: 'ReactNode', def: '—', desc: '前置图标插槽' },
      ]}
      code={`import { Tag } from '@/components/merach-ui';

<Tag intent="brand" variant="solid">新品首发</Tag>
<Tag intent="warning" icon={<Flame />}>燃脂 420 kcal</Tag>
<Tag shape="pill" variant="outline">Rower Q1S</Tag>
<Tag intent="danger" variant="soft" closeable onClose={hide}>即将售罄</Tag>`}
    >
      <Section title="全部意图色">
        <Preview column>
          <div className="flex flex-wrap items-center gap-2">
            <Tag intent="brand" variant="solid">新品首发</Tag>
            <Tag intent="warning" variant="solid">限时直降</Tag>
            <Tag intent="success" variant="solid">静音认证</Tag>
            <Tag intent="info" variant="solid">蓝牙 5.3</Tag>
            <Tag intent="danger" variant="solid">即将售罄</Tag>
            <Tag variant="solid">默认</Tag>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Tag intent="brand" icon={<Zap className="h-3 w-3" />}>瞬时功率</Tag>
            <Tag intent="warning" icon={<Flame className="h-3 w-3" />}>燃脂 420 kcal</Tag>
            <Tag intent="success" icon={<Volume2 className="h-3 w-3" />}>≤ 38dB 静音</Tag>
            <Tag intent="info" icon={<Timer className="h-3 w-3" />}>30 min 课程</Tag>
            <Tag intent="danger" variant="outline">库存紧张</Tag>
            <Tag variant="outline">阻力 32 档</Tag>
          </div>
          {visible && (
            <div>
              <Tag intent="brand" closeable onClose={() => setVisible(false)}>
                可关闭标签 · 点击 × 移除
              </Tag>
            </div>
          )}
        </Preview>
      </Section>
    </DocShell>
  );
};

/* --------------------------------- Badge ---------------------------------- */

const BadgeDoc: React.FC = () => (
  <DocShell
    intro="徽标：数值上限折叠（99+）、圆点与多意图色，附着在购物车、消息、设备图标右上角，数值使用 tabular-nums。"
    evolution="保留 NutUI Badge 的 value / max / dot API，新增 intent 色板并默认使用表面色描边（ring）保证深浅两版浮起。"
    api={[
        { name: 'preset', type: 'bag', def: '—', desc: '购物袋数量默认品牌蓝，数量为 0 时隐藏。' },
      { name: 'value', type: 'number | string', def: '—', desc: '徽标内容（数字或短文本）' },
      { name: 'max', type: 'number', def: '99', desc: '数值上限，超出显示 `99+`' },
      { name: 'dot', type: 'boolean', def: 'false', desc: '仅展示圆点' },
      { name: 'intent', type: `'default' | 'brand' | 'success' | 'warning' | 'danger' | 'info'`, def: `'danger'`, desc: '徽标底色' },
      { name: 'children', type: 'ReactNode', def: '—', desc: '被包裹的触发内容；缺省时独立渲染' },
    ]}
    code={`import { Avatar, Badge, Button } from '@/components/merach-ui';

<Badge preset="bag" value={1} />

<Badge value={3}><Button variant="outline" size="sm">购物车</Button></Badge>
<Badge value={128} max={99}><Button variant="ghost" size="sm">消息</Button></Badge>
<Badge dot intent="success"><Avatar name="教练" size={28} /></Badge>`}
    >
      <Section title="购物袋角标" note="数字为一位时 16 × 16px，圆角 20px，字号 11px。">
        <div className="flex gap-4">
          {[1, 12, 128].map(value => <Badge key={value} preset="bag" value={value} />)}
        </div>
      </Section>
      <Section title="附着场景">
        <Preview>
          <Badge value={3}>
            <Button variant="outline" size="sm">购物车</Button>
          </Badge>
          <Badge value={128} max={99} intent="warning">
            <Button variant="ghost" size="sm">消息</Button>
          </Badge>
          <Badge dot intent="success">
            <Button variant="ghost" size="sm">设备已连接</Button>
          </Badge>
          <Badge value="New" intent="brand">
            <Button variant="ghost" size="sm">课程库</Button>
          </Badge>
        </Preview>
      </Section>
    </DocShell>
  );

/* -------------------------------- Progress -------------------------------- */

const ProgressDoc: React.FC = () => {
  const [burn, setBurn] = useState(68);

  return (
    <DocShell
      intro="进度条：柔灰轨道 + 性能色填充，支持标签 / 数值 / 自定义高度；darkSurface 适配深色品牌物料表面。"
      evolution="保留 NutUI Progress 的 percent / showText / strokeHeight / color API，进度变化使用 spring 缓动（cubic-bezier(0.22,1,0.36,1)）。"
      api={[
        { name: 'percent', type: 'number', def: '—', desc: '进度 0–100，自动收敛边界' },
        { name: 'showText', type: 'boolean', def: 'false', desc: '右上角百分比读数（tabular-nums）' },
        { name: 'label', type: 'string', def: '—', desc: '左上角标签' },
        { name: 'color', type: 'string', def: `'#14C3FF'`, desc: '填充色（性能色板）' },
        { name: 'strokeHeight', type: 'number', def: '8', desc: '轨道高度 px' },
        { name: 'darkSurface', type: 'boolean', def: 'false', desc: '深色表面适配（白色半透明轨道）' },
      ]}
      code={`import { Progress } from '@/components/merach-ui';

<Progress percent={burn} showText label="今日燃脂进度" />
<Progress percent={72} strokeHeight={5} color="#FF7049" label="卡路里 320/450 kcal" />
<Progress percent={86} color="#08D994" darkSurface showText label="目标完成度" />`}
    >
      <Section title="训练数据场景">
        <Preview column>
          <Progress percent={burn} showText label="今日燃脂进度" />
          <Progress percent={72} strokeHeight={5} color={MERACH.warm} label="卡路里 320 / 450 kcal" showText />
          <Progress percent={86} strokeHeight={6} color={MERACH.power} label="功率耐力" />
          <Progress percent={40} strokeHeight={6} color={MERACH.calm} label="静音档位占比" />
          <Progress percent={64} showText label="深色物料示例（darkSurface）" darkSurface className="rounded-[12px] bg-[#101820] p-4" />
        </Preview>
        <div className="mt-4">
          <Field label="percent">
            <input
              type="range"
              min={0}
              max={100}
              value={burn}
              onChange={(e) => setBurn(Number(e.target.value))}
              className="w-40 accent-[#14C3FF]"
              aria-label="调节燃脂进度"
            />
            <span className="text-[13px] tabular-nums text-[var(--muted)]">{burn}%</span>
          </Field>
        </div>
      </Section>
    </DocShell>
  );
};

/* --------------------------------- Avatar --------------------------------- */

const AvatarDoc: React.FC = () => (
  <DocShell
    intro="头像：圆形 / 方形两态，图片加载失败自动回退为品牌淡蓝底字母缩写，字号随尺寸自适应。"
    evolution="对齐 NutUI Avatar 的 src / size API，回退底色统一为 #14C3FF/14% 淡星河蓝以保持品牌呼吸感。"
    api={[
        { name: 'preset', type: 'review', def: '—', desc: '手机 30px，桌面 35px，可用 size 覆盖。' },
      { name: 'src', type: 'string', def: '—', desc: '图片地址，加载失败回退缩写' },
      { name: 'alt / name', type: 'string', def: `''`, desc: '替代文本与缩写来源（前 2 字符）' },
      { name: 'size', type: 'number', def: '36', desc: '像素尺寸' },
      { name: 'shape', type: `'circle' | 'square'`, def: `'circle'`, desc: '圆形或 10px 方形' },
    ]}
    code={`import { Avatar } from '@/components/merach-ui';

<Avatar preset="review" name="Liam Wilson" />

<Avatar name="李敏教练" size={44} />
<Avatar src="/coach/zhang.jpg" alt="张教练" size={36} />
<Avatar name="MERACH 官方" shape="square" size={36} />`}
    >
      <Section title="评价头像" note="随视口切换为 30px 或 35px，图像缺失时显示姓名缩写。">
        <Avatar preset="review" name="Liam Wilson" />
      </Section>
      <Section title="教练与社区成员">
        <Preview>
          <Avatar name="李敏" size={44} />
          <Avatar name="张启" size={36} />
          <Avatar name="MERACH" shape="square" size={36} />
          <Avatar src="/not-exist.jpg" name="回退示例" size={36} />
          <Avatar size={28} name="s" />
        </Preview>
      </Section>
    </DocShell>
  );

/* ---------------------------------- Tabs ---------------------------------- */

const TabsDoc: React.FC = () => {
  const [lineKey, setLineKey] = useState('detail');
  const [pillKey, setPillKey] = useState('fat');

  return (
    <DocShell
      intro="首页筛选栏使用 segmented 变体。通用内容页可继续使用 line 下划线或 pill 紧凑分段。"
      evolution="对齐 NutUI Tabs 的 items / value / onChange API，默认形态切换为官网极简下划线，补全 ARIA tablist 与 ←/→/Home/End 键盘导航。"
      api={[
        { name: 'items', type: `{ key: string; label: ReactNode; disabled?: boolean; count?: number; content?: ReactNode }[]`, def: '—', desc: '选项配置，content 渲染关联面板，count 渲染计数徽标' },
        { name: 'value / defaultValue / onChange', type: 'string', def: '首个可用项', desc: '受控 / 非受控激活键' },
        { name: 'variant', type: `'line' | 'pill' | 'segmented'`, def: `'line'`, desc: '下划线、旧版紧凑分段或首页分段切换。' },
        { name: 'segmentSize', type: "'category' | 'scene' | 'review'", def: 'category', desc: '三种首页分段栏尺寸。' },
        { name: 'ariaLabel', type: 'string', def: '—', desc: 'tablist 无障碍标签' },
      ]}
      code={`import { Tabs } from '@/components/merach-ui';

// 默认：官网极简下划线 (.tab-switcher)
<Tabs
  value={lineKey} onChange={setLineKey}
  items={[
    { key: 'detail', label: '商品详情', content: <p className="mt-3 text-sm">Merach Q1S 全亚稳磁阻划船机</p> },
    { key: 'params', label: '规格参数', content: <p className="mt-3 text-sm">32 档磁阻 · 噪声 ≤ 38dB</p> },
    { key: 'reviews', label: '用户评价', count: 126, content: <p className="mt-3 text-sm">4.8 / 5 · 126 条评价</p> },
  ]}
/>

// 次级：紧凑分段切换
<Tabs variant="pill" items={[...]} />`}
    >
      <Section title="line 变体（官网默认）· 极简下划线切换">
        <Preview column>
          <Tabs
            variant="line"
            value={lineKey}
            onChange={setLineKey}
            ariaLabel="商品信息"
            className="w-full"
            items={[
              { key: 'detail', label: '商品详情', content: <p className="mt-3 text-sm">Merach Q1S 全亚稳磁阻划船机</p> },
              { key: 'params', label: '规格参数', content: <p className="mt-3 text-sm">32 档磁阻 · 噪声 ≤ 38dB</p> },
              { key: 'reviews', label: '用户评价', count: 126, content: <p className="mt-3 text-sm">4.8 / 5 · 126 条评价</p> },
            ]}
          />
        </Preview>
      </Section>
      <Section title="pill 变体 · 4px 紧凑分段">
        <Preview column>
          <Tabs
            variant="pill"
            value={pillKey}
            onChange={setPillKey}
            ariaLabel="课程分类"
            items={[
              { key: 'all', label: '全部', count: 24, content: <p className="mt-3 text-sm">燃脂、力量与恢复课程</p> },
              { key: 'fat', label: '燃脂', count: 8, content: <p className="mt-3 text-sm">HIIT 燃脂 · 室内划船</p> },
              { key: 'strength', label: '力量', count: 6, content: <p className="mt-3 text-sm">核心稳定 · 哑铃力量训练</p> },
              { key: 'stretch', label: '拉伸', disabled: true },
            ]}
          />
        </Preview>
      </Section>
    </DocShell>
  );
};

/* ------------------------------- Breadcrumb -------------------------------- */

const BreadcrumbDoc: React.FC = () => {
  const [destination, setDestination] = useState('');
  return <DocShell
    intro="面包屑：层级导航当前页加粗高亮，历史层级弱灰并在悬停时转为星河蓝文字色。"
    evolution="对齐 NutUI Breadcrumb 的 items / separator API，分隔符统一为 12px chevron 且间距收敛到 6px。"
    api={[
      { name: 'items', type: `{ label: ReactNode; href?: string; onClick?: () => void }[]`, def: '—', desc: '层级列表，末项自动作为当前页（aria-current）' },
      { name: 'separator', type: 'ReactNode', def: 'ChevronRight', desc: '自定义分隔符' },
      { name: 'ariaLabel', type: 'string', def: `'面包屑'`, desc: 'nav 无障碍标签' },
    ]}
    code={`import { Breadcrumb } from '@/components/merach-ui';

<Breadcrumb items={[
  { label: '首页', href: '/' },
  { label: '健身器材', href: '/equipment' },
  { label: '划船机', href: '/rowing' },
  { label: 'Merach Q1S' },
]} />`}
  >
    <Section title="商品详情路径">
      <Preview>
        <Breadcrumb
          className="w-full"
          items={[
            { label: '首页', onClick: () => setDestination('首页') },
            { label: '健身器材', onClick: () => setDestination('健身器材') },
            { label: '划船机', onClick: () => setDestination('划船机') },
            { label: 'Merach Q1S 全亚稳磁阻划船机' },
          ]}
        />
      </Preview>
      <div role="status" className={destination ? 'mt-2 text-sm text-[var(--muted)]' : 'sr-only'}>
        {destination && `已选择导航层级 · ${destination}`}
      </div>
    </Section>
  </DocShell>;
};

/* --------------------------------- Steps ----------------------------------- */

const StepsDoc: React.FC = () => {
  const [current, setCurrent] = useState(1);

  return (
    <DocShell
      intro="步骤条：已完成节点使用星河蓝淡底对勾，当前节点为暗夜黑实底（暗色模式反转），连接轨道随完成度过渡；横竖两个方向。"
      evolution="对齐 NutUI Steps 的 items / current / direction API，节点收敛为 28px 圆形并以色彩状态替代 NutUI 的图标风格。"
      api={[
        { name: 'items', type: `{ title: string; description?: string; disabled?: boolean }[]`, def: '—', desc: '步骤配置' },
        { name: 'current', type: 'number', def: '—', desc: '当前步骤索引（0 起），之前的步骤为已完成' },
        { name: 'direction', type: `'horizontal' | 'vertical'`, def: `'horizontal'`, desc: '横排（引导页）或竖排（详情侧栏）' },
      ]}
      code={`import { Steps } from '@/components/merach-ui';

<Steps
  current={1}
  items={[
    { title: '开启设备', description: '长按 Q1S 电源键 3 秒' },
    { title: '搜索设备', description: 'App 自动发现附近 MERACH 设备' },
    { title: '输入配对码', description: '设备屏幕显示 6 位配对码' },
    { title: '连接成功', description: '固件与课程数据自动同步' },
  ]}
/>`}
    >
      <Section title="蓝牙配对流程 · 横向">
        <Preview column className="gap-1">
          <Steps
            current={current}
            className="w-full pt-2"
            items={[
              { title: '开启设备', description: '长按电源键 3 秒' },
              { title: '搜索设备', description: '发现附近设备' },
              { title: '输入配对码', description: '6 位配对码' },
              { title: '连接成功', description: '同步课程数据' },
            ]}
          />
        </Preview>
        <div className="mt-4 flex items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => setCurrent(Math.max(0, current - 1))}>
            上一步
          </Button>
          <Button size="sm" onClick={() => setCurrent(Math.min(3, current + 1))}>
            下一步
          </Button>
          <span className="text-[12.5px] tabular-nums text-[var(--muted)]">current = {current}</span>
        </div>
      </Section>
      <Section title="退款流程 · 纵向">
        <Preview>
          <Steps
            direction="vertical"
            current={2}
            className="w-full"
            items={[
              { title: '提交申请', description: '2025-11-20 14:32' },
              { title: '仓库验收', description: '设备已完成质检' },
              { title: '退款处理', description: '预计 1–3 个工作日到账' },
              { title: '完成', description: '退款已原路返回' },
            ]}
          />
        </Preview>
      </Section>
    </DocShell>
  );
};

/* ------------------------------- Pagination -------------------------------- */

const PaginationDoc: React.FC = () => {
  const [page, setPage] = useState(4);

  return (
    <DocShell
      intro="分页：4px 圆角页码、纯黑选中态与省略号折叠。上一页和下一页在边界自动禁用，页码使用等宽数字。"
      evolution="默认隐藏总数，传入 showTotal 即可显示。"
      api={[
        { name: 'total', type: 'number', def: '—', desc: '数据总条数' },
        { name: 'pageSize', type: 'number', def: '10', desc: '每页条数' },
        { name: 'current / defaultCurrent / onChange', type: 'number', def: '—', desc: '受控 / 非受控页码' },
        { name: 'showTotal', type: 'boolean', def: 'false', desc: '展示「共 n 条」读数' },
        { name: 'disabled', type: 'boolean', def: 'false', desc: '整体禁用' },
      ]}
      code={`import { Pagination } from '@/components/merach-ui';

<Pagination total={126} pageSize={10} current={page} onChange={setPage} showTotal />`}
    >
      <Section title="用户评价 · 126 条">
        <Preview>
          <Pagination total={126} pageSize={10} current={page} onChange={setPage} showTotal />
        </Preview>
      </Section>
    </DocShell>
  );
};

/* --------------------------------- Dialog ---------------------------------- */

const DialogDoc: React.FC = () => {
  const phone = useExamplePhone();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [bundleOpen, setBundleOpen] = useState(false);
  const [accessoryOpen, setAccessoryOpen] = useState(false);
  const [kit, setKit] = useState(kits[0]);
  const [draft, setDraft] = useState(kit);
  const [storeOpen, setStoreOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [dangerOpen, setDangerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const closeConfirm = () => {
    setLoading(false);
    setConfirmOpen(false);
  };
  useEffect(() => {
    if (!confirmOpen || !loading) return;
    const timer = window.setTimeout(closeConfirm, 900);
    return () => window.clearTimeout(timer);
  }, [confirmOpen, loading]);

  return (
    <DocShell
      intro="配件详情始终居中。套餐选择在桌面居中，在手机从底部弹出。按 Esc、点遮罩或关闭按钮后，焦点回到触发器。"
      evolution="商城弹窗保留右上角关闭按钮。搜索与菜单只显示内容区，套餐详情可加底部操作。"
      api={[
        { name: 'preset', type: "'store' | 'accessory' | 'bundle'", def: '—', desc: '商城默认宽 440px，配件详情宽 560 / 358px，套餐在手机为 390 × 332px。关闭按钮 44 × 44px。' },
        { name: 'position', type: "'center' | 'bottom'", def: '按预设', desc: 'bundle 默认 bottom，store 默认 center。bottom 仅在手机贴底，配件始终居中。' },
        { name: 'showActions', type: 'boolean', def: '按预设', desc: 'bundle 默认隐藏操作区，其他默认显示。菜单和搜索也可隐藏。' },
        { name: 'closeLabel', type: 'string', def: '关闭', desc: '右上角关闭按钮的无障碍名称' },
        { name: 'open / onClose', type: 'boolean · () => void', def: '—', desc: '受控开关；ESC 与遮罩点击触发 onClose' },
        { name: 'title / description', type: 'ReactNode', def: '—', desc: '分别关联 aria-labelledby 和 aria-describedby' },
        { name: 'confirmText / cancelText', type: 'string', def: `'确定' / '取消'`, desc: '操作按钮文案' },
        { name: 'onConfirm / confirmLoading', type: '() => void · boolean', def: '—', desc: '确认回调与异步 loading' },
        { name: 'danger', type: 'boolean', def: 'false', desc: '确认按钮切换为危险操作红色' },
        { name: 'showCancel', type: 'boolean', def: 'true', desc: '是否显示取消按钮' },
        { name: 'children', type: 'ReactNode', def: '—', desc: '自定义内容区' },
      ]}
      code={`import { Dialog } from '@/components/merach-ui';

<Dialog preset="accessory" open={open} onClose={close} title="Accessory details" showActions={false} />
<Dialog preset="bundle" open={open} onClose={close} title="Choose a bundle">{options}</Dialog>

<Dialog preset="store" position="bottom" open={open} onClose={() => setOpen(false)}
  title="Choose a bundle" showCancel={false} confirmText="Confirm selection"
  onConfirm={handleConfirm}>{options}</Dialog>

<Dialog preset="store" open={open} onClose={() => setOpen(false)}
  title="Corner Gym" showCancel={false} confirmText="Add to Cart" />

<Dialog
  open={open} onClose={() => setOpen(false)}
  title="加入购物车"
  description="Merach Q1S 全亚稳磁阻划船机 × 1"
  confirmText="确认加入"
  onConfirm={handleAdd} confirmLoading={loading}
/>
<Dialog danger title="删除训练记录" description="删除后无法恢复，确认继续？" ... />`}
    >
      <Section title="配件详情与套餐选择"
        note={phone ? '配件宽 358px，套餐底部抽屉 390 × 332px，顶部圆角 16px。' : '配件宽 560px，套餐宽 440px。关闭按钮 44 × 44px。'}>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="outline" aria-haspopup="dialog" onClick={() => setAccessoryOpen(true)}>查看配件</Button>
          <Button aria-haspopup="dialog" onClick={() => setBundleOpen(true)}>选择套餐</Button>
          <span role="status" className="text-sm">已选 {kit}</span>
        </div>
        <Dialog preset="accessory" open={accessoryOpen} onClose={() => setAccessoryOpen(false)}
          title="配件详情" description="Floor Mat · 保护地板，减轻器械移动时的摩擦。" showActions={false} />
        <Dialog preset="bundle" open={bundleOpen} onClose={() => setBundleOpen(false)} title="选择套餐">
          <BundleOptions value={kit} onChange={next => { setKit(next); setBundleOpen(false); }} />
        </Dialog>
      </Section>
      <Section title="商城弹窗 · 确认后更新"
        note={phone ? '手机贴底，上角 16px，底部预留安全区。按 Esc、点遮罩或关闭键可放弃更改。' : '桌面居中，最大宽 440px。切换到手机基准可预览底部抽屉。'}>
        <div className="flex flex-wrap items-center gap-4">
          <Button aria-haspopup="dialog" onClick={() => { setDraft(kit); setSheetOpen(true); }}>确认套餐</Button>
        </div>
        <Dialog preset="store" position="bottom" open={sheetOpen} onClose={() => setSheetOpen(false)}
          title="选择套餐" description="确认后更新当前套餐。" showCancel={false} confirmText="确认选择"
          onConfirm={() => { setKit(draft); setSheetOpen(false); }}>
          <BundleOptions value={draft} onChange={setDraft} />
        </Dialog>
      </Section>
      <Section title="商城弹窗" note="面板圆角 16px，主操作高 46px、圆角 6px。仅演示关闭流程。">
        <Button onClick={() => setStoreOpen(true)}>打开商城弹窗</Button>
        <Dialog preset="store" open={storeOpen} onClose={() => setStoreOpen(false)}
          title="Corner Gym" description="本地示例，点击按钮仅关闭弹窗。" showCancel={false} confirmText="Add to Cart" />
      </Section>
      <Section title="弹窗触发">
        <Preview>
          <Button variant="primary" onClick={() => setConfirmOpen(true)}>
            加入购物车弹窗
          </Button>
          <Button variant="danger" onClick={() => setDangerOpen(true)}>
            危险操作弹窗
          </Button>
        </Preview>
      </Section>

      <Dialog
        open={confirmOpen}
        onClose={closeConfirm}
        title="加入购物车"
        description="Merach Q1S 全亚稳磁阻划船机 × 1，支持 30 天免费试用与免费上门安装服务。"
        confirmText="确认加入"
        onConfirm={() => setLoading(true)}
        confirmLoading={loading}
      />
      <Dialog
        open={dangerOpen}
        onClose={() => setDangerOpen(false)}
        danger
        title="删除训练记录"
        description="将删除 2025 年 11 月的全部 12 条划船机训练记录，删除后无法恢复。"
        confirmText="确认删除"
      />
    </DocShell>
  );
};

/* --------------------------------- Alert ----------------------------------- */

const AlertDoc: React.FC = () => {
  const [storeNotice, setStoreNotice] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  return (
    <DocShell
      intro="Alert 用于页面内的提示。Toast 用于操作完成后的短时反馈。"
      evolution="商城模式在底部显示纯文本胶囊，通用模式在顶部显示图标与关闭按钮。"
      api={[
        { name: 'Toast.preset', type: 'store', def: '—', desc: '底部文字提示，预留安全区。' },
        { name: 'intent', type: `'info' | 'success' | 'warning' | 'danger'`, def: `'info'`, desc: '信息 / 成功 / 警示 / 危险（映射性能色板）' },
        { name: 'title / description', type: 'ReactNode', def: '—', desc: '标题与正文' },
        { name: 'closeable / onClose', type: 'boolean · () => void', def: 'false', desc: '关闭按钮与回调' },
        { name: 'children', type: 'ReactNode', def: '—', desc: '附加内容' },
        { name: 'Toast.open / onClose', type: 'boolean · () => void', def: '—', desc: '通知横幅受控开关' },
        { name: 'Toast.duration', type: 'number', def: '3000', desc: '自动关闭毫秒数，0 表示常驻' },
      ]}
      code={`import { Alert, Toast } from '@/components/merach-ui';

<Toast preset="store" open={open} onClose={() => setOpen(false)} title="Added to bag" />

<Alert intent="info" title="蓝牙未连接" description="连接 Q1S 后可同步训练数据。" closeable onClose={hide} />
<Alert intent="warning" title="训练负荷过高" description="已连续训练 6 天，建议安排休息日。" />

<Toast open={toastOpen} onClose={() => setToastOpen(false)}
  intent="success" title="固件更新成功" description="Q1S 已升级至 v2.3.1" />`}
    >
      <Section title="商城轻提示" note="距底部 24px 并避开安全区，默认 3 秒后消失。">
        <Button onClick={() => setStoreNotice(true)}>显示底部提示</Button>
        <Toast preset="store" open={storeNotice} onClose={() => setStoreNotice(false)} title="本地演示，已加入购物袋" />
      </Section>
      <Section title="四态警告">
        <Preview column>
          <Alert intent="info" title="蓝牙未连接" description="连接 Merach Q1S 后可同步训练数据与大屏排行。" />
          <Alert intent="success" title="课程已收藏" description="「HIIT 燃脂 20 分钟」已加入你的训练计划。" />
          {!dismissed && <Alert
            intent="warning"
            title="训练负荷过高"
            description="已连续训练 6 天，建议在课程表中安排一个恢复日。"
            closeable
            onClose={() => setDismissed(true)}
          />}
          <Alert intent="danger" title="库存不足" description="P16 椭圆机当前仅剩 2 台，下单后保留 30 分钟。" />
        </Preview>
        <div role="status">
          {dismissed && <p className="mt-2 text-[12px] text-[var(--muted)]">警告已关闭</p>}
        </div>
      </Section>
      <Section title="Toast 通知横幅">
        <Preview>
          <Button onClick={() => setToastOpen(true)}>触发固件更新通知</Button>
        </Preview>
      </Section>
      <Toast
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        intent="success"
        title="固件更新成功"
        description="Merach Q1S 已升级至 v2.3.1，新增 4 档阻力曲线。"
      />
    </DocShell>
  );
};

/* -------------------------------- Tooltip ---------------------------------- */

const TooltipDoc: React.FC = () => (
  <DocShell
    intro="文字提示：反色气泡（暗夜黑 / 暗色反白）+ 45° 箭头，hover 与 focus 双通道触发，四个方向可选。"
    evolution="保留 NutUI Tooltip 的 placement / content 语义，气泡与箭头统一为 HeroUI 反色表面并加入 100ms 淡入。"
    api={[
      { name: 'content', type: 'ReactNode', def: '—', desc: '气泡内容' },
      { name: 'placement', type: `'top' | 'bottom' | 'left' | 'right'`, def: `'top'`, desc: '弹出方向' },
      { name: 'open / onOpenChange', type: 'boolean · (open: boolean) => void', def: '—', desc: '缺省跟随悬停或焦点；受控时 Escape 请求关闭' },
      { name: 'children', type: 'ReactNode', def: '—', desc: '触发元素' },
      { name: 'role', type: `'tooltip'`, def: '—', desc: '内置 ARIA tooltip 角色与箭头装饰' },
    ]}
    code={`import { Tooltip } from '@/components/merach-ui';

<Tooltip content="全亚稳磁阻 32 档，从热身到冲刺全覆盖" placement="top">
  <Tag intent="brand">阻力 32 档</Tag>
</Tooltip>`}
    >
      <Section title="四个方向">
        <Preview className="justify-around">
          <Tooltip content="磁阻 32 档 · 热身到冲刺" placement="top">
            <Button variant="outline" size="sm">top</Button>
          </Tooltip>
          <Tooltip content="低至 38dB 的静音表现" placement="bottom">
            <Button variant="outline" size="sm">bottom</Button>
          </Tooltip>
          <Tooltip content="燃脂心率区间 120–150 bpm" placement="left">
            <Button variant="outline" size="sm">left</Button>
          </Tooltip>
          <Tooltip content="蓝牙 5.3 · 10m 稳定连接" placement="right">
            <Button variant="outline" size="sm">right</Button>
          </Tooltip>
        </Preview>
      </Section>
    </DocShell>
  );

/* --------------------------------- Drawer ---------------------------------- */

const DrawerDoc: React.FC = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <DocShell
      intro="抽屉：侧边抽屉贴边直角（0px）、底部抽屉 16px 顶圆角；支持 surface 跟随主题或 dark（官网移动端深黑 #111111 导航抽屉）。"
      evolution="整合 NutUI Drawer 与官网 .drawer-panel，新增 tone='surface' | 'dark'，统一 ESC / 遮罩退出与滚动锁定。"
      api={[
        { name: 'open / onClose', type: 'boolean · () => void', def: '—', desc: '受控开关；ESC 与遮罩关闭' },
        { name: 'side', type: `'right' | 'left' | 'bottom' | 'top'`, def: `'right'`, desc: '滑出方向（侧边直角，上下 16px 圆角）' },
        { name: 'tone', type: `'surface' | 'dark'`, def: `'surface'`, desc: 'surface 跟随主题；dark 为官网移动端 #111111 深色导航面板' },
        { name: 'title / footer', type: 'ReactNode', def: '—', desc: '标题与底部操作区' },
        { name: 'size', type: 'number | string', def: '340', desc: '横向抽屉宽度 / 纵向抽屉高度' },
        { name: 'closeable', type: 'boolean', def: 'true', desc: '右上角关闭按钮' },
        { name: 'role', type: `'dialog'`, def: '—', desc: '内置 aria-modal 弹层语义' },
      ]}
      code={`import { Button, Drawer } from '@/components/merach-ui';

<Drawer open={open} onClose={close} side="right" title="购物车"
  footer={<Button variant="primary" block>去结算 (¥2,698)</Button>}>
  {/* 购物车商品列表 */}
</Drawer>

// 官网移动端深色菜单抽屉 (#111111)
<Drawer open={navOpen} onClose={closeNav} side="left" tone="dark" title="MERACH MENU">
  {/* 导航列表 */}
</Drawer>`}
    >
      <Section title="右侧购物车 / 深色导航 / 底部筛选">
        <Preview>
          <Button onClick={() => setCartOpen(true)}>打开购物车抽屉</Button>
          <Button variant="outline" onClick={() => setNavOpen(true)}>
            深色导航抽屉 (#111)
          </Button>
          <Button variant="secondary" onClick={() => setFilterOpen(true)}>
            打开底部筛选
          </Button>
        </Preview>
      </Section>

      <Drawer
        open={navOpen}
        onClose={() => setNavOpen(false)}
        side="left"
        tone="dark"
        title="MERACH"
        size={300}
      >
        <div className="space-y-1">
          {['Rowing Machines', 'Exercise Bikes', 'Treadmills', 'Vibration Plates', 'Merach App'].map((nav) => (
            <div
              key={nav}
              className="flex items-center justify-between border-b border-white/10 py-3 text-[14.5px] font-medium text-white/90"
            >
              <span>{nav}</span>
              <span className="text-white/40">→</span>
            </div>
          ))}
        </div>
      </Drawer>

      <Drawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        side="right"
        title="购物车 · 2 件"
        footer={
          <Button variant="primary" block size="lg">
            去结算 (¥2,698)
          </Button>
        }
      >
        <div className="space-y-3">
          {[
            { name: 'Merach Q1S 全亚稳磁阻划船机', spec: '旗舰黑 · 标准版', price: 2499 },
            { name: 'Merach 智能跳绳 S9', spec: '白色 · 无绳/有绳双模式', price: 199 },
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-3 rounded-[12px] bg-[var(--background)] p-3">
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-medium text-[var(--foreground)]">{item.name}</div>
                <div className="mt-0.5 text-[12px] text-[var(--muted)]">{item.spec}</div>
              </div>
              <Price price={item.price} digits={0} size="sm" thousands />
            </div>
          ))}
        </div>
      </Drawer>

      <Drawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        side="bottom"
        title="筛选课程"
        size={320}
      >
        <div className="space-y-4">
          <div>
            <div className="mb-2 text-[13px] font-medium text-[var(--foreground)]">训练目标</div>
            <div className="flex flex-wrap gap-2">
              <Tag intent="brand" variant="solid">减脂</Tag>
              <Tag variant="outline">增肌</Tag>
              <Tag variant="outline">塑形</Tag>
              <Tag variant="outline">康复</Tag>
            </div>
          </div>
          <div>
            <div className="mb-2 text-[13px] font-medium text-[var(--foreground)]">课程时长</div>
            <div className="flex flex-wrap gap-2">
              <Tag variant="outline">≤ 10 min</Tag>
              <Tag intent="warning" variant="soft">10–30 min</Tag>
              <Tag variant="outline">≥ 30 min</Tag>
            </div>
          </div>
        </div>
      </Drawer>
    </DocShell>
  );
};

/* -------------------------------- Skeleton --------------------------------- */

const SkeletonDoc: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <DocShell
      intro="骨架屏：柔灰圆条脉冲（animate-pulse）预占商品卡 / 列表版式，loading=false 时无缝切换为真实内容。"
      evolution="对齐 NutUI Skeleton 的 rows / avatar / title / animated / loading API，色板收敛为 --default 灰以避免抢焦点。"
      api={[
        { name: 'rows', type: 'number', def: '3', desc: '文本行占位数（末行 2/3 宽）' },
        { name: 'avatar', type: 'boolean', def: 'false', desc: '左侧圆形头像占位' },
        { name: 'title', type: 'boolean', def: 'true', desc: '标题行占位（1/3 宽）' },
        { name: 'animated', type: 'boolean', def: 'true', desc: '脉冲动画' },
        { name: 'loading', type: 'boolean', def: 'true', desc: 'false 时渲染 children（异步就绪）' },
      ]}
      code={`import { Skeleton } from '@/components/merach-ui';

<Skeleton loading={loading} avatar title rows={2}>
  <ProductCard title="Merach Q1S 划船机" ... />
</Skeleton>`}
    >
      <Section title="商品卡片加载">
        <Preview className="gap-6">
          <Skeleton avatar title rows={2} loading={loading} className="max-w-[300px]">
            <div className="max-w-[300px] text-[13px] text-[var(--foreground)]">
              Merach Q1S 全亚稳磁阻划船机 · 内容加载完成，骨架屏已切换为真实节点。
            </div>
          </Skeleton>
          <Skeleton rows={4} title={false} loading className="max-w-[220px]" />
        </Preview>
        <div className="mt-4">
          <Field label="loading">
            <Switch size="sm" ariaLabel="加载状态" checked={loading} onChange={setLoading} />
          </Field>
        </div>
      </Section>
    </DocShell>
  );
};

/* -------------------------------- Collapse --------------------------------- */

const CollapseDoc: React.FC = () => {
  const [accordionKeys, setAccordionKeys] = useState<string[]>(['delivery']);
  const [multiKeys, setMultiKeys] = useState<string[]>(['warranty']);

  const items = [
    {
      key: 'delivery',
      title: '配送范围与时效',
      content: '全国大陆地区包邮；大部分城市 48 小时内发货，偏远地区 3–5 天。发运后可在订单详情查看物流轨迹。',
    },
    {
      key: 'install',
      title: '是否提供上门安装',
      content: 'Q1S 划船机出厂前已完成 90% 预组装，开箱后仅需 4 颗螺丝；如需上门安装可在订单页预约免费安装服务。',
    },
    {
      key: 'warranty',
      title: '质保政策',
      content: '整机质保 1 年，电机与磁阻系统质保 3 年；运动 App 会员随设备赠送 12 个月。',
    },
    {
      key: 'return',
      title: '退换货说明',
      content: '签收后 7 天内无理由退货（未使用且包装完好）；30 天免费试用期内退货由品牌承担往返运费。',
      disabled: true,
    },
  ];

  return (
    <DocShell
      intro="折叠面板：grid-rows 高度动画（无布局抖动），手风琴模式单开、多开模式自由组合；支持禁用项与 extra 附件插槽。"
      evolution="对齐 NutUI Collapse 的 items / accordion / defaultActiveKeys API，动画升级为 grid-template-rows 过渡并加入 chevron 旋转。"
      api={[
        { name: 'items', type: `{ key: string; title: ReactNode; content: ReactNode; disabled?: boolean; extra?: ReactNode }[]`, def: '—', desc: '面板配置' },
        { name: 'accordion', type: 'boolean', def: 'false', desc: '手风琴模式（同时只开一个）' },
        { name: 'defaultActiveKeys / activeKeys / onChange', type: 'string[]', def: '[]', desc: '受控 / 非受控展开键数组' },
        { name: 'aria-expanded / aria-controls', type: '—', desc: '每面板自动绑定展开语义' },
      ]}
      code={`import { Collapse } from '@/components/merach-ui';

<Collapse accordion defaultActiveKeys={['delivery']} items={[
  { key: 'delivery', title: '配送范围与时效', content: '全国大陆地区包邮…' },
  { key: 'install', title: '是否提供上门安装', content: '出厂 90% 预组装…' },
]} />`}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Section title="手风琴 · 商品 FAQ">
          <Preview column>
            <Collapse
              accordion
              activeKeys={accordionKeys}
              onChange={setAccordionKeys}
              items={items}
              className="w-full"
            />
          </Preview>
        </Section>
        <Section title="多开 · 附加 extra">
          <Preview column>
            <Collapse
              activeKeys={multiKeys}
              onChange={setMultiKeys}
              className="w-full"
              items={[
                { ...items[0], extra: <Tag intent="info" variant="soft" size="sm">48h 发货</Tag> },
                { ...items[2], extra: <Tag intent="success" variant="soft" size="sm">3 年质保</Tag> },
                items[3],
              ]}
            />
          </Preview>
        </Section>
      </div>
    </DocShell>
  );
};

/* ---------------------------------- Card ----------------------------------- */

const CardDoc: React.FC = () => {
  const [opened, setOpened] = useState(false);
  return <DocShell
    intro="通用卡片：对齐官网首页 6px 容器圆角 + 细描边，支持 white (#FFFFFF) / warm (#F9F8F5) / neutral (#F6F6F6) 三种官方表面色。卡片默认不带阴影；PC 端鼠标悬浮（hoverable / shadow=&quot;hover&quot;）或明确指定 shadow=&quot;always&quot; 时呈现官方投影 0 4px 16px 0 rgba(156, 164, 172, 0.3)（#9CA4AC 30%）。"
    evolution="对齐 NutUI Card 的 title / extra / footer 插槽语义，默认静置无阴影，悬浮与重点卡片投影参数严格锁定为 X:0 Y:4 Blur:16 Spread:0 #9CA4AC 30%。"
    api={[
      { name: 'title / subtitle / extra', type: 'ReactNode', def: '—', desc: '头部标题、副标题与右侧附件' },
      { name: 'surface', type: `'white' | 'warm' | 'neutral'`, def: `'white'`, desc: '官网三阶表面色：纯白 / 暖白 #F9F8F5 / 中性灰 #F6F6F6' },
      { name: 'shadow', type: `'none' | 'hover' | 'always'`, def: `'none'（hoverable 时为 'hover'）`, desc: '阴影策略：默认无阴影；hover 仅 PC 鼠标悬浮出现；always 用于特定重点卡片常驻投影（0 4px 16px 0 rgba(156,164,172,0.3)）' },
      { name: 'footer', type: 'ReactNode', def: '—', desc: '底部操作区（带分隔线）' },
      { name: 'padded', type: 'boolean', def: 'true', desc: '内边距 20px' },
      { name: 'hoverable', type: 'boolean', def: 'false', desc: '启用悬停上浮 -3px，并默认联动 PC 悬浮投影' },
      { name: 'onClick / ariaLabel', type: '() => void · string', desc: '卡片按钮操作与无障碍名称' },
    ]}
    code={`import { Button, Card, Progress } from '@/components/merach-ui';

{/* 默认静置无阴影 */}
<Card title="本周运动报告" subtitle="2025.11.24 – 11.30"
  extra={<Button variant="soft" size="sm">查看详情</Button>}
  footer={<Button variant="primary" block>生成分享海报</Button>}>
  <Progress percent={82} showText label="周目标完成度" />
</Card>

{/* PC 鼠标悬浮出现投影 */}
<Card hoverable>力量训练包</Card>

{/* 特定卡片明确要求常驻投影 */}
<Card shadow="always">重点推荐卡片</Card>`}
    >
      <Section title="默认无阴影 · PC 悬浮投影 · 指定常驻投影">
        <Preview className="items-stretch">
          <Card
            title="本周运动报告（默认无阴影）"
            subtitle="2025.11.24 – 11.30 · Q1S × 4 次"
            className="w-full max-w-[340px]"
            extra={<Tag intent="brand" variant="soft" size="sm">连续 3 周</Tag>}
            footer={
              <Button variant="primary" block>
                生成分享海报
              </Button>
            }
          >
            <div className="space-y-3">
              <Progress percent={82} showText label="周目标完成度" />
              <Progress percent={64} color={MERACH.power} label="功率耐力" showText />
            </div>
          </Card>
          <div className="flex w-full max-w-[260px] flex-col gap-3">
            <Card hoverable ariaLabel="查看力量训练包" onClick={() => setOpened((value) => !value)}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#14C3FF]/12 text-[#0369A1] dark:text-[#14C3FF]">
                  <Dumbbell className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-[var(--foreground)]">PC 悬浮出现阴影</div>
                  <div className="text-[12px] text-[var(--muted)]">hoverable · 静置无阴影</div>
                </div>
              </div>
            </Card>
            <Card shadow="always">
              <div className="space-y-1">
                <div className="text-[14px] font-semibold text-[var(--foreground)]">指定重点投影卡片</div>
                <div className="text-[12px] text-[var(--muted)]">shadow=&quot;always&quot; · #9CA4AC 30%</div>
              </div>
            </Card>
          </div>
        </Preview>
        <div role="status" className={opened ? 'mt-3 text-sm text-[var(--muted)]' : 'sr-only'}>
          {opened && '力量训练包包含哑铃力量、核心稳定与全身训练。'}
        </div>
      </Section>
    </DocShell>;
};

/* ------------------------------ ProductCard -------------------------------- */

const ProductCardDoc: React.FC = () => {
  const [added, setAdded] = useState(0);
  const [details, setDetails] = useState(false);

  return (
    <DocShell
      afterCode={
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">紧凑商品条 · compact</h2>
          <ComponentDocs entry="ProductCard" />
        </section>
      }
      intro="电商产品卡片：对齐官网 6px 卡片圆角、4px 内嵌图区与 4px 等高行动按钮；默认静置无阴影，PC 端鼠标悬浮呈现 -3px 抬升与 0 4px 16px 0 rgba(156, 164, 172, 0.3) 投影（支持 shadow=&quot;none&quot; | &quot;hover&quot; | &quot;always&quot;）。"
      evolution="整合 NutUI Card 与 Price 的电商语义，默认无静置阴影，PC 悬停与显式阴影均使用 #9CA4AC 30% 官方投影参数。"
      api={[
        { name: 'title / subtitle', type: 'string', def: '—', desc: '商品名与卖点副标题' },
        { name: 'badge', type: `{ label: string; intent?: 'brand' | 'success' | 'warning' | 'danger' }`, def: '—', desc: '左上角角标（Tag 实底）' },
        { name: 'image', type: 'ReactNode', def: '默认线稿占位', desc: '商品图插槽' },
        { name: 'price / originalPrice / symbol', type: 'number · string', def: `'¥'`, desc: '价格组合（有原价时自动 promo 色）' },
        { name: 'rating / reviews', type: 'number', def: '—', desc: '只读星级与评价数（tabular-nums）' },
        { name: 'metrics', type: `{ label: string; value: string; percent?: number; color?: string }[]`, def: '[]', desc: '性能指标行（燃脂性能 / 静音表现 / 阻力档位）' },
        { name: 'shadow', type: `'none' | 'hover' | 'always'`, def: `'hover'`, desc: '阴影策略：默认静置无阴影，PC 鼠标悬浮出现官方投影；always 用于特定卡片常驻阴影' },
        { name: 'buyText / detailText', type: 'string', def: `'加入购物车' / '查看详情'`, desc: '按钮文案' },
        { name: 'onBuy / onDetail', type: '() => void', def: '—', desc: '加购与详情回调（有回调才渲染按钮区）' },
      ]}
      code={`import { ProductCard } from '@/components/merach-ui';

<ProductCard
  title="Merach Q1S 全亚稳磁阻划船机"
  subtitle="NASA 级滑轨 · 32 档磁阻 · 静音 ≤38dB"
  badge={{ label: '新品首发', intent: 'brand' }}
  price={2499} originalPrice={3299}
  rating={4.8} reviews={2314}
  metrics={[
    { label: '燃脂性能', value: '高', percent: 92 },
    { label: '静音表现', value: '38dB', percent: 86, color: '#A7C7FF' },
    { label: '阻力档位', value: '32 档', percent: 100, color: '#FF7049' },
  ]}
  onBuy={() => addToCart('Q1S')}
  onDetail={() => goDetail('Q1S')}
/>`}
    >
      <Section title="Q1S 划船机 · 商城卡片">
        <Preview className="items-stretch justify-center">
          <ProductCard
            title="Merach Q1S 全亚稳磁阻划船机"
            subtitle="NASA 级滑轨 · 32 档磁阻 · 静音 ≤38dB"
            badge={{ label: '新品首发', intent: 'brand' }}
            price={2499}
            originalPrice={3299}
            rating={4.8}
            reviews={2314}
            metrics={[
              { label: '燃脂性能', value: '高', percent: 92 },
              { label: '静音表现', value: '38dB', percent: 86, color: MERACH.calm },
              { label: '阻力档位', value: '32 档', percent: 100, color: MERACH.warm },
            ]}
            onBuy={() => setAdded((quantity) => quantity + 1)}
            onDetail={() => setDetails((value) => !value)}
          />
        </Preview>
        <div role="status" className={added || details ? 'mt-3 text-[12.5px] text-[var(--muted)]' : 'sr-only'}>
          {added > 0 && <p>购物车已有 {added} 台 Q1S</p>}
          {details && <p>Q1S 支持 32 档磁阻与折叠收纳。</p>}
        </div>
      </Section>
    </DocShell>
  );
};

/* ------------------------------- Registry ---------------------------------- */

const DOCS_REGISTRY: Record<MerachDocKey, React.FC> = {
  button: ButtonDoc,
  link: LinkDoc,
  empty: EmptyDoc,
  input: InputDoc,
  'input-number': InputNumberDoc,
  switch: SwitchDoc,
  radio: RadioDoc,
  checkbox: CheckboxDoc,
  rate: RateDoc,
  slider: SliderDoc,
  price: PriceDoc,
  tag: TagDoc,
  badge: BadgeDoc,
  progress: ProgressDoc,
  avatar: AvatarDoc,
  tabs: TabsDoc,
  breadcrumb: BreadcrumbDoc,
  steps: StepsDoc,
  pagination: PaginationDoc,
  dialog: DialogDoc,
  alert: AlertDoc,
  tooltip: TooltipDoc,
  drawer: DrawerDoc,
  skeleton: SkeletonDoc,
  collapse: CollapseDoc,
  card: CardDoc,
  'product-card': ProductCardDoc,
  CarouselControls: () => <ComponentDocs entry="CarouselControls" />,
  CardRail: () => <ComponentDocs entry="CardRail" />,
  MediaBanner: () => <ComponentDocs entry="MediaBanner" />,
  AwardStrip: () => <ComponentDocs entry="AwardStrip" />,
  FeatureCard: () => <ComponentDocs entry="FeatureCard" />,
  BenefitCard: () => <ComponentDocs entry="BenefitCard" />,
  ReviewCard: () => <ComponentDocs entry="ReviewCard" />,
  ImageHotspots: () => <ComponentDocs entry="ImageHotspots" />,
  BundlePicker: () => <ComponentDocs entry="BundlePicker" />,
  StoreHeader: () => <ComponentDocs entry="StoreHeader" />,
  StoreFooter: () => <ComponentDocs entry="StoreFooter" />,
  SubscribeForm: () => <ComponentDocs entry="SubscribeForm" />,
};

export const MERACH_DOC_KEYS = Object.keys(DOCS_REGISTRY) as MerachDocKey[];

export const MerachComponentDocs: React.FC<{ docKey: string }> = ({ docKey }) => {
  const phone = useExamplePhone();
  if (!Object.hasOwn(DOCS_REGISTRY, docKey)) return null;
  const Doc = DOCS_REGISTRY[docKey as MerachDocKey];
  const previews: Record<string, React.FC<{ phone: boolean }>> = {
    tabs: SegmentedPreview, CarouselControls: CarouselControlsPreview, input: InputPreview,
    SubscribeForm: SubscribeFormPreview, price: PricePreview, tag: TagPreview,
  };
  const LivePreview = previews[docKey];
  return (
    <Suspense fallback={<p>正在载入示例…</p>}>
      {LivePreview && <LivePreview phone={phone} />}
      <Doc />
    </Suspense>
  );
};

