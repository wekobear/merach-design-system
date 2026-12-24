import { useLayoutEffect, useRef, useState } from 'react';
import { Input, Price, Switch, Tag } from '../merach-ui';
import { CodeBlock, Section } from '../MerachComponentDocs';
import { useExampleViewport } from './ExampleViewport';
import { measuredSize } from './measurements';
import './v3-commerce.css';

interface ViewportProps { phone: boolean }

export function PricePreview({ phone }: ViewportProps) {
  const { width } = useExampleViewport();
  const [original, setOriginal] = useState(true);
  const [savings, setSavings] = useState(true);
  const [decimals, setDecimals] = useState(true);
  const [promo, setPromo] = useState(false);
  const code = [
    `import { ${savings ? 'Price, Tag' : 'Price'} } from '@/components/merach-ui';`,
    '',
    '<Price preset="bundle" price={399} symbol="$" aria-live="polite"',
    promo && '  tone="promo"',
    original && '  originalPrice={498}',
    !decimals && '  digits={0}',
    savings && '  tag={<Tag preset="savings">Save $99</Tag>}',
    '/>',
  ].filter(line => line !== false).join('\n');

  return (
    <div className="v3-commerce-doc">
      <Section
        title="套餐价格"
        note="现价、原价和节省金额使用 Inter 等宽数字。促销字色 #B93812，划线价 #5F646A。动态合计使用 aria-live 低优先级播报。"
      >
        <div className="v3-commerce-tray">
          <Price
            preset="bundle"
            price={399}
            symbol="$"
            aria-live="polite"
            tone={promo ? 'promo' : 'default'}
            originalPrice={original ? 498 : undefined}
            digits={decimals ? 2 : 0}
            tag={savings && <Tag preset="savings">Save $99</Tag>}
          />
        </div>
        <div className="v3-commerce-options">
          <Switch label="促销现价" checked={promo} onChange={setPromo} />
          <Switch label="划线原价" checked={original} onChange={setOriginal} />
          <Switch label="节省标签" checked={savings} onChange={setSavings} />
          <Switch label="两位小数" checked={decimals} onChange={setDecimals} />
        </div>
        <table className="v3-commerce-spec" aria-label="套餐价格三端基准，单位为像素">
          <thead>
            <tr><th>基准 (px)</th><th>现价字号</th><th>原价字号</th><th>间距</th><th>最小高度</th></tr>
          </thead>
          <tbody>
            <tr aria-current={phone}><th scope="row">手机 390</th><td>24</td><td>20</td><td>8</td><td>44</td></tr>
            <tr aria-current={width === 1440}><th scope="row">桌面 1440</th><td>21</td><td>18</td><td>12</td><td>60</td></tr>
            <tr aria-current={width === 1920}><th scope="row">桌面 1920</th><td>28</td><td>24</td><td>12</td><td>60</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="商详正文与吸底" note="正文 28 / 24px，吸底 22 / 20px。整数与小数同字号。">
        <div className="v3-commerce-tray">
          {(['pdp', 'sticky'] as const).map(preset => (
            <div key={preset} className="flex flex-wrap items-center gap-4 text-sm text-black">
              <span>{preset === 'pdp' ? '正文' : '吸底'}</span>
              <Price preset={preset} price={399.99} symbol="$" digits={decimals ? 2 : 0} tone={promo ? 'promo' : 'default'} />
            </div>
          ))}
        </div>
      </Section>
      <CodeBlock code={code} />
    </div>
  );
}

const tagExamples = {
  savings: { text: 'Save $99', label: '节省金额', radius: 6 },
  discount: { text: '20% OFF', label: '图片折扣', radius: 4 },
};

type Promo = keyof typeof tagExamples;

function TagSample({ preset, text, onChange }: { preset: Promo; text: string; onChange: (text: string) => void }) {
  const example = tagExamples[preset];
  const tray = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState('');
  useLayoutEffect(() => {
    const tag = tray.current?.firstElementChild;
    if (!(tag instanceof HTMLElement)) return;
    const observer = new ResizeObserver(() => setSize(measuredSize(tag)));
    observer.observe(tag);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="v3-commerce-sample">
      <div className="v3-commerce-tray" ref={tray}>
        <Tag preset={preset}>{text || example.text}</Tag>
      </div>
      <p>{size} · 圆角 {example.radius}px</p>
      <Input
        label={`${example.label} · ${preset}`}
        size="lg"
        value={text}
        placeholder={example.text}
        onChange={onChange}
      />
    </div>
  );
}

export function TagPreview({ phone }: ViewportProps) {
  const { width } = useExampleViewport();
  const [savings, setSavings] = useState(tagExamples.savings.text);
  const [discount, setDiscount] = useState(tagExamples.discount.text);
  const code = `import { Tag } from '@/components/merach-ui';

<>
  <Tag preset="savings">{${JSON.stringify(savings || tagExamples.savings.text)}}</Tag>
  <Tag preset="discount">{${JSON.stringify(discount || tagExamples.discount.text)}}</Tag>
</>`;

  return (
    <div className="v3-commerce-doc">
      <Section title="首页方案 3 · 促销标签" note="修改文案可查看标签的实际宽高。清空输入会恢复示例文案。">
        <div className="v3-commerce-samples">
          <TagSample preset="savings" text={savings} onChange={setSavings} />
          <TagSample preset="discount" text={discount} onChange={setDiscount} />
        </div>
        <table className="v3-commerce-spec" aria-label="促销标签三端字号和行高，单位为像素">
          <thead>
            <tr><th>字号 / 行高 (px)</th><th>节省金额</th><th>图片折扣</th></tr>
          </thead>
          <tbody>
            <tr aria-current={phone}><th scope="row">手机 390</th><td>12 / 14</td><td>16 / 23</td></tr>
            <tr aria-current={width === 1440}><th scope="row">桌面 1440</th><td>14 / 17</td><td>16 / 23</td></tr>
            <tr aria-current={width === 1920}><th scope="row">桌面 1920</th><td>16 / 19</td><td>20 / 23</td></tr>
          </tbody>
        </table>
      </Section>
      <CodeBlock code={code} />
    </div>
  );
}
