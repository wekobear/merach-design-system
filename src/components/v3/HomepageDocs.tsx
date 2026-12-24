import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useExampleViewport } from '../docs/ExampleViewport';
import { homepageCatalog, type HomepageEntry } from './catalog';

const names = Object.keys(homepageCatalog) as HomepageEntry[];
export default function HomepageDocs() {
  const [name, setSelected] = useState<HomepageEntry>('MediaBanner');
  const { width: basis, select } = useExampleViewport();
  const [auto, setAuto] = useState(false);
  useLayoutEffect(() => { setAuto(false); }, [basis]);
  const width = auto ? 0 : basis;
  const setDevice = (next: typeof basis) => {
    setAuto(false);
    select(next);
  };
  const frame = useRef<HTMLIFrameElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  useLayoutEffect(() => {
    const el = viewport.current!;
    const observer = new ResizeObserver(() => setAvailable(el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const scale = width && available ? Math.min(1, available / width) : 1;
  const height = width === 1920 ? 1080 : width === 1440 ? 900 : width === 390 ? 844 : 640;
  const spec = homepageCatalog[name];
  const fullPage = '?doc=page-homepage&view=full';
  const url = fullPage + (spec.section === 'hero' ? '' : '#' + spec.section);
  // Scroll only the embedded document. Keep its carousel, selection and cart state intact.
  const locate = useCallback(() => {
    const doc = frame.current?.contentDocument;
    const target = doc?.getElementById(homepageCatalog[name].section);
    const win = doc?.defaultView;
    if (!win || !target) return;
    const top = target.id === 'hero' ? 0 : win.scrollY + target.getBoundingClientRect().top;
    win.scrollTo({ top, behavior: 'instant' });
  }, [name]);
  useLayoutEffect(() => {
    locate();
    const id = requestAnimationFrame(locate);
    return () => cancelAnimationFrame(id);
  }, [locate, width]);
  return (
    <div className="mv3-doc">
      <div className="mv3-doc-picker">
        <label htmlFor="v3-component">定位组件</label>
        <select id="v3-component" value={name} onChange={event => setSelected(event.target.value as HomepageEntry)}>
          {names.map(key => <option value={key} key={key}>{key} · {homepageCatalog[key].label}</option>)}
        </select>
      </div>
      <p>{spec.desc}</p>
      <section className="mv3-doc-preview" aria-label="首页方案 3 整页预览">
        <div className="mv3-doc-toolbar">
          <div role="group" aria-label="预览宽度">
            <button type="button" aria-pressed={width === 0} onClick={() => setAuto(true)}>自适应</button>
            <button type="button" aria-pressed={width === 390} onClick={() => setDevice(390)}>手机 390</button>
            <button type="button" aria-pressed={width === 1440} onClick={() => setDevice(1440)}>桌面 1440</button>
            <button type="button" aria-pressed={width === 1920} onClick={() => setDevice(1920)}>桌面 1920</button>
          </div>
          <a href={url} target="_blank" rel="noreferrer">全屏预览 <ExternalLink size={16} aria-hidden /></a>
        </div>
        <div className="mv3-doc-viewport" ref={viewport} style={{ height: Math.ceil(height * scale) }}>
          <iframe ref={frame} title="首页方案 3" src={fullPage} onLoad={locate} loading="lazy"
            style={{ width: width || '100%', height, transform: 'scale(' + scale + ')' }} />
        </div>
      </section>
      <p className="mv3-doc-note">可直接操作预览。固定宽度预览按容器等比缩放。购物袋、评价和订阅仅在本地演示，刷新后重置。</p>
    </div>
  );
}
