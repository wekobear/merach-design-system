import React, { useEffect, useRef, useState } from 'react';
import { Search, X, FileText, Layers, Palette, Copy, Check, Smartphone } from 'lucide-react';
import type { PageId } from '../data/navigation';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (pageId: PageId) => void;
}

const SEARCH_ENTRIES: Array<{
  title: string;
  section: string;
  keywords: string;
  pageId: PageId;
  icon: 'doc' | 'comp' | 'theme';
}> = [
  { title: '介绍', section: '快速开始', keywords: 'intro 介绍 getting started native', pageId: 'intro', icon: 'doc' },
  { title: '快速开始', section: '快速开始', keywords: 'quick start install expo uniwind', pageId: 'quick-start', icon: 'doc' },
  { title: '组件总览', section: '组件', keywords: 'components 按钮 开关 输入框', pageId: 'components', icon: 'comp' },
  { title: 'Button 按钮', section: '组件', keywords: 'button 按钮 primary secondary', pageId: 'button', icon: 'comp' },
  { title: 'Switch 开关', section: '组件', keywords: 'switch toggle 开关', pageId: 'switch', icon: 'comp' },
  { title: 'Input 输入框', section: '组件', keywords: 'input textfield 输入框 表单', pageId: 'input', icon: 'comp' },
  { title: 'Tabs 标签页', section: '组件', keywords: 'tabs segmented 分段', pageId: 'tabs', icon: 'comp' },
  { title: 'Accordion 手风琴', section: '组件', keywords: 'accordion faq 折叠', pageId: 'accordion', icon: 'comp' },
  { title: 'Dialog 对话框', section: '组件', keywords: 'dialog modal 弹窗', pageId: 'dialog', icon: 'comp' },
  { title: '颜色与主题变量', section: '手册', keywords: 'colors theming tokens 颜色 主题 暗色', pageId: 'colors', icon: 'theme' },
];

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const filtered = SEARCH_ENTRIES.filter((entry) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.section.toLowerCase().includes(q) ||
      entry.keywords.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="hero-overlay w-full max-w-[540px] overflow-hidden rounded-[18px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--separator)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文档、组件或设计变量..."
            className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[var(--default)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-[13.5px] text-[var(--muted)]">
              未找到匹配 “{query}” 的内容
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  onNavigate(item.pageId);
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3 py-2.5 text-left transition-colors hover:bg-[var(--default)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--background)] text-[var(--muted)]">
                    {item.icon === 'doc' && <FileText className="h-3.5 w-3.5" />}
                    {item.icon === 'comp' && <Layers className="h-3.5 w-3.5" />}
                    {item.icon === 'theme' && <Palette className="h-3.5 w-3.5" />}
                  </span>
                  <div>
                    <div className="text-[13.5px] font-medium text-[var(--foreground)]">
                      {item.title}
                    </div>
                    <div className="text-[11.5px] text-[var(--muted)]">{item.section}</div>
                  </div>
                </div>
                <span className="text-[11px] text-[var(--muted-subtle)]">跳转 →</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface QrPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export const QrPreviewModal: React.FC<QrPreviewModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const expoUrl = 'exp://u.expo.dev/heroui-native-showcase';

  if (!open) return null;

  const copyLink = () => {
    navigator.clipboard?.writeText(expoUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="hero-overlay w-full max-w-[360px] rounded-[20px] p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--foreground)]">
            <Smartphone className="h-4 w-4 text-[var(--accent)]" />
            <span>扫码预览 Native 应用</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--default)] text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-2 text-left text-[13px] text-[var(--muted)]">
          使用手机上的 Expo Go 扫描下方二维码，即时预览移动端组件动效与交互体验。
        </p>

        {/* Crisp stylized QR placeholder */}
        <div className="mx-auto my-5 inline-flex rounded-[16px] border border-[var(--border)] bg-white p-4 shadow-xs">
          <svg
            viewBox="0 0 120 120"
            className="h-40 w-40 text-[#18181b]"
            fill="currentColor"
            aria-label="Expo QR Preview"
          >
            {/* Corner finders */}
            <path d="M8 8h28v28H8V8zm6 6v16h16V14H14zm4 4h8v8h-8v-8z" />
            <path d="M84 8h28v28H84V8zm6 6v16h16V14H90zm4 4h8v8h-8v-8z" />
            <path d="M8 84h28v28H8V84zm6 6v16h16V90H14zm4 4h8v8h-8v-8z" />
            {/* Data matrix dots */}
            <rect x="44" y="10" width="6" height="6" rx="1.5" />
            <rect x="56" y="10" width="12" height="6" rx="1.5" />
            <rect x="44" y="22" width="12" height="6" rx="1.5" />
            <rect x="64" y="22" width="10" height="6" rx="1.5" />
            <rect x="44" y="34" width="6" height="6" rx="1.5" />
            <rect x="56" y="34" width="18" height="6" rx="1.5" />
            <rect x="10" y="46" width="12" height="6" rx="1.5" />
            <rect x="28" y="46" width="10" height="6" rx="1.5" />
            <rect x="10" y="58" width="6" height="14" rx="1.5" />
            <rect x="22" y="60" width="14" height="6" rx="1.5" />
            <rect x="46" y="46" width="28" height="28" rx="6" fill="#18181b" />
            <path
              d="M54 55l5-2.5v9l-5 2.5v-9zm6.5 4l5-2.5v9l-5 2.5v-9z"
              fill="#ffffff"
            />
            <rect x="84" y="46" width="12" height="6" rx="1.5" />
            <rect x="102" y="46" width="10" height="12" rx="1.5" />
            <rect x="84" y="58" width="12" height="12" rx="1.5" />
            <rect x="102" y="66" width="10" height="6" rx="1.5" />
            <rect x="44" y="84" width="14" height="6" rx="1.5" />
            <rect x="64" y="84" width="10" height="12" rx="1.5" />
            <rect x="84" y="84" width="12" height="6" rx="1.5" />
            <rect x="102" y="84" width="10" height="16" rx="1.5" />
            <rect x="44" y="96" width="8" height="14" rx="1.5" />
            <rect x="58" y="102" width="16" height="8" rx="1.5" />
            <rect x="82" y="96" width="14" height="14" rx="1.5" />
            <rect x="102" y="106" width="10" height="6" rx="1.5" />
          </svg>
        </div>

        <button
          type="button"
          onClick={copyLink}
          className="hero-pressable flex w-full cursor-pointer items-center justify-between rounded-[12px] bg-[var(--default)] px-3.5 py-2.5 font-mono text-[12px] text-[var(--foreground)] hover:bg-[var(--default-hover)]"
        >
          <span className="truncate">{expoUrl}</span>
          {copied ? (
            <Check className="ml-2 h-3.5 w-3.5 shrink-0 text-emerald-500" />
          ) : (
            <Copy className="ml-2 h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
          )}
        </button>
      </div>
    </div>
  );
};
