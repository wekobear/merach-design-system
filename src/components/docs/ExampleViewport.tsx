import { createContext, useContext, useInsertionEffect, useState, type ReactNode } from 'react';
import type { Platform } from '../../data/navigation';
import { PhoneViewport, usePhone } from '../merach-ui/usePhone';

export const useExamplePhone = usePhone;
const widths = [390, 1440, 1920] as const;
type Width = typeof widths[number];
const Preview = createContext<{ width: Width; select: (width: Width) => void } | null>(null);
export const useExampleViewport = () => useContext(Preview)!;

/** The sidebar remembers the last desktop choice. Page iframes use their own viewport. */
export function ExampleViewport({ platform, onChange, children }: {
  platform: Platform; onChange: (platform: Platform) => void; children: ReactNode;
}) {
  const [desktop, setDesktop] = useState<1440 | 1920>(() => window.innerWidth >= 1680 ? 1920 : 1440);
  const phone = platform === 'native';
  const width = phone ? 390 : desktop;
  const select = (next: Width) => {
    if (next !== 390) setDesktop(next);
    onChange(next === 390 ? 'native' : 'web');
  };
  // Install the CSS breakpoint before children measure buttons and rail stops.
  useInsertionEffect(() => {
    const root = document.documentElement;
    root.dataset.merachViewport = phone ? 'phone' : 'desktop';
    root.dataset.merachWidth = String(width);
    return () => {
      delete root.dataset.merachViewport;
      delete root.dataset.merachWidth;
    };
  }, [phone, width]);
  return <Preview value={{ width, select }}><PhoneViewport value={phone}>{children}</PhoneViewport></Preview>;
}

export function ViewportToolbar() {
  const { width, select } = useExampleViewport();
  return (
    <div role="group" aria-label="组件尺寸基准"
      className="mt-4 inline-flex flex-wrap rounded-[6px] bg-[var(--default)] p-1 text-sm">
      {widths.map(value => (
        <button type="button" key={value} aria-pressed={value === width}
          className="min-h-11 cursor-pointer rounded-[4px] px-3 aria-pressed:bg-[var(--surface)] aria-pressed:font-semibold"
          onClick={() => select(value)}>
          {value === 390 ? 'MO · 手机 390' : 'PC · 桌面 ' + value}
        </button>
      ))}
    </div>
  );
}
