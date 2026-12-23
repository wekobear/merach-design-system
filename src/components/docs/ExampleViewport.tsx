import { useInsertionEffect, type ReactNode } from 'react';
import type { Platform } from '../../data/navigation';
import { PhoneViewport, usePhone } from '../merach-ui/usePhone';

export const useExamplePhone = usePhone;

/** Only the documentation can force a breakpoint. Embedded pages use their own viewport. */
export function ExampleViewport({ platform, children }: { platform: Platform; children: ReactNode }) {
  const phone = platform === 'native';
  // Install the CSS breakpoint before children measure buttons and rail stops.
  useInsertionEffect(() => {
    const root = document.documentElement;
    root.dataset.merachViewport = phone ? 'phone' : 'desktop';
    return () => { delete root.dataset.merachViewport; };
  }, [phone]);
  return <PhoneViewport value={phone}>{children}</PhoneViewport>;
}

export function ViewportToolbar({ onChange }: { onChange: (platform: Platform) => void }) {
  const phone = useExamplePhone();
  return (
    <div role="group" aria-label="组件尺寸基准"
      className="mt-4 inline-flex rounded-[6px] bg-[var(--default)] p-1 text-sm">
      {(['native', 'web'] as const).map(key => (
        <button type="button" key={key} aria-pressed={phone === (key === 'native')}
          className="relative min-h-9 cursor-pointer rounded-[4px] px-4 after:absolute after:-inset-y-1 after:inset-x-0 aria-pressed:bg-[var(--surface)] aria-pressed:font-semibold"
          onClick={() => onChange(key)}>
          {key === 'native' ? 'MO · 手机 390' : 'PC · 桌面 1920'}
        </button>
      ))}
    </div>
  );
}
