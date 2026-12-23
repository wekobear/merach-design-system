import { useState } from 'react';
import { CardExample } from '../docs/V3CardExamples';
import { CommerceExample } from '../docs/V3CommerceExamples';
import { ShellExample } from '../docs/V3ShellExamples';
import { MediaBanner, Button } from '../merach-ui';
import { AwardsDemo, slides } from './mediaSamples';
import { CodeBlock, PropsTable } from '../MerachComponentDocs';
import raw from '../merach-ui/manifest.json?raw';
import type { HomepageEntry } from './catalog';

interface Prop { type: string; description?: string; default: unknown; defaultExpression?: string; required: boolean }
interface Example { imports: string[]; reactImports?: string[]; setup?: string; tsx: string }
interface Entry {
  name: string;
  props: Record<string, Prop>;
  example: Example;
  homepageExample?: Example;
}
const manifest: { components: Entry[]; types: Record<string, {props: Entry['props']}> } = JSON.parse(raw);
function snippet(example: Example) {
  return [
    example.reactImports && "import { " + example.reactImports.join(', ') + " } from 'react';",
    "import { " + example.imports.join(', ') + " } from '@/components/merach-ui';",
    '\nexport function Example() {',
    example.setup && '  ' + example.setup,
    '  return (\n    ' + example.tsx + '\n  );',
    '}',
  ].filter(Boolean).join('\n');
}

function BannerExample() {
  const [message, setMessage] = useState('');
  return (
    <div className="mv3-banner-example">
      <MediaBanner slides={slides} variant="brand" ariaLabel="品牌横幅"
        onChange={() => setMessage('')}
        actions={slide => <Button preset="brand" variant="white" onClick={() => setMessage(slide.title)}>Learn More</Button>} />
      <p role="status" className="mv3-doc-note mt-3">{message || '切换分页点或滑动图片，点击按钮查看当前标题。'}</p>
    </div>
  );
}

function Example({ entry }: { entry: HomepageEntry }) {
  switch (entry) {
    case 'CardRail': case 'FeatureCard': case 'BenefitCard': case 'ReviewCard': case 'ProductCard':
      return <CardExample entry={entry} />;
    case 'ImageHotspots': case 'BundlePicker':
      return <CommerceExample entry={entry} />;
    case 'StoreHeader': case 'StoreFooter':
      return <ShellExample entry={entry} />;
    case 'AwardStrip':
      return <div className="mv3-award-example"><AwardsDemo /></div>;
    case 'MediaBanner':
      return <BannerExample />;
    default: return null;
  }
}

export default function ComponentDocs({ entry: name }: { entry: HomepageEntry }) {
  const doc = manifest.components.find(component => component.name === name)!;
  const example = doc.homepageExample ?? doc.example;
  const props = name === 'ProductCard' ? manifest.types.MerachProductStripProps.props : doc.props;
  const rows = Object.entries(props).map(([key, prop]) => ({
    name: key + (prop.required ? ' *' : ''), type: prop.type,
    def: prop.defaultExpression ?? (prop.default == null ? '—' : String(prop.default)),
    desc: prop.description ?? '',
  }));
  return (
    <div className="mv3-doc" data-component={name}>
      {name !== 'CarouselControls' && name !== 'SubscribeForm' && (
        <div className="mv3-preview"><Example entry={name} key={name} /></div>
      )}
      <CodeBlock code={snippet(example)} />
      <p className="mv3-doc-note">* 为必填参数。请替换示例资源和回调。</p>
      <PropsTable rows={rows} label={name === 'ProductCard' ? '紧凑商品条 · ' : undefined} />
    </div>
  );
}
