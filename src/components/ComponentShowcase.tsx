import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Bell,
  Sparkles,
  Search,
  Lock,
  Plus,
  Trash2,
  X,
} from 'lucide-react';

interface ComponentShowcaseProps {
  focusSection?: string;
  hideHeader?: boolean;
}

export const ComponentShowcase: React.FC<ComponentShowcaseProps> = ({
  focusSection,
  hideHeader = false,
}) => {
  const [switchStates, setSwitchStates] = useState({
    notify: true,
    haptics: true,
    reduceMotion: false,
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'tokens' | 'motion'>('overview');
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [inputVal, setInputVal] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [loadingBtn, setLoadingBtn] = useState(false);

  const triggerLoading = () => {
    setLoadingBtn(true);
    setTimeout(() => setLoadingBtn(false), 1100);
  };

  const sectionHeading: Record<string, { title: string; subtitle: string }> = {
    components: {
      title: '组件预览',
      subtitle: '基于复刻的 HeroUI v3 视觉体系构建的交互式基础组件，可直接作为你自有组件库的样式基线。',
    },
    button: {
      title: 'Button 按钮',
      subtitle: '具备轻触回弹动画（Scale Spring）、柔和表面阴影与清晰层次的交互按钮。',
    },
    switch: {
      title: 'Switch 开关',
      subtitle: '面向触控与桌面双端优化的胶囊开关控件，平滑过渡状态色。',
    },
    input: {
      title: 'Input 输入框',
      subtitle: '采用 12px field-radius、极细表面阴影与平滑焦点环的表单输入组件。',
    },
    tabs: {
      title: 'Tabs 标签页',
      subtitle: '胶囊分段容器与纯白浮起激活态，呼应 HeroUI 标志性分段切换视觉。',
    },
    accordion: {
      title: 'Accordion 手风琴',
      subtitle: '用于 FAQ 与可折叠信息分组的轻量级容器。',
    },
    dialog: {
      title: 'Dialog 对话框',
      subtitle: '使用 overlay-shadow 与高通透毛玻璃遮罩呈现聚焦操作。',
    },
  };

  const meta = sectionHeading[focusSection || 'components'] || sectionHeading.components;

  return (
    <div className="space-y-8">
      {!hideHeader && (
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.022em] text-[var(--foreground)]">
            {meta.title}
          </h1>
          <p className="mt-2 text-[16px] leading-relaxed text-[var(--muted)]">
            {meta.subtitle}
          </p>
        </div>
      )}

      {/* 1. Button Showcase */}
      <section className="hero-surface rounded-[16px] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--foreground)]">Button 按钮变体</h2>
            <p className="text-[13px] text-[var(--muted)]">点击体验 HeroUI 标志性的轻触微缩放（scale 0.965）与配色系统</p>
          </div>
          <span className="rounded-full bg-[var(--default)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted)]">
            Interactive
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={triggerLoading}
            className="hero-pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium shadow-sm"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-foreground)',
            }}
          >
            {loadingBtn ? (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {loadingBtn ? '构建中...' : 'Primary 主要按钮'}
          </button>

          <button
            type="button"
            className="hero-pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--default)] px-4 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--default-hover)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Secondary 次级
          </button>

          <button
            type="button"
            className="hero-pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            Soft 柔和态
          </button>

          <button
            type="button"
            className="hero-pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-4 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--default)]"
          >
            Outline 描边
          </button>

          <button
            type="button"
            className="hero-pressable inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-rose-500/12 px-4 text-[13.5px] font-medium text-rose-600 hover:bg-rose-500/18 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Danger
          </button>
        </div>
      </section>

      {/* 2. Switch + Tabs Row */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Switch Card */}
        <section className="hero-surface rounded-[16px] p-6">
          <h2 className="text-[15px] font-semibold text-[var(--foreground)]">Switch 开关</h2>
          <p className="mt-0.5 mb-5 text-[13px] text-[var(--muted)]">平滑弹簧阻尼切换</p>

          <div className="space-y-4">
            {[
              { key: 'notify' as const, label: '推送通知', desc: '实时接收组件发布更新' },
              { key: 'haptics' as const, label: '触觉反馈', desc: '移动端交互触发微震动' },
              { key: 'reduceMotion' as const, label: '减弱动态效果', desc: '遵循系统无障碍偏好' },
            ].map((item) => {
              const checked = switchStates[item.key];
              return (
                <div key={item.key} className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[13.5px] font-medium text-[var(--foreground)]">
                      {item.label}
                    </div>
                    <div className="text-[12px] text-[var(--muted)]">{item.desc}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    onClick={() =>
                      setSwitchStates((s) => ({ ...s, [item.key]: !s[item.key] }))
                    }
                    className="relative inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200"
                    style={{
                      backgroundColor: checked ? 'var(--accent)' : 'var(--default-hover)',
                    }}
                  >
                    <span
                      className={`h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-transform duration-200 ease-out ${
                        checked ? 'translate-x-[20px]' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tabs & Chips Card */}
        <section className="hero-surface flex flex-col justify-between rounded-[16px] p-6">
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--foreground)]">Tabs 分段标签页</h2>
            <p className="mt-0.5 mb-5 text-[13px] text-[var(--muted)]">与左侧导航栏一致的胶囊分段体验</p>

            <div className="inline-flex w-full rounded-full bg-[var(--default)] p-1">
              {(
                [
                  { id: 'overview', label: '概览' },
                  { id: 'tokens', label: '设计变量' },
                  { id: 'motion', label: '动效曲线' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 cursor-pointer rounded-full py-1.5 text-[13px] font-medium transition-all duration-150 ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--surface-shadow)]'
                        : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-[12px] bg-[var(--background)] p-3.5 text-[13px] leading-relaxed text-[var(--muted)]">
              {activeTab === 'overview' &&
                '组件库采用三层明度阶梯（Canvas #F6F6F6 → Surface #FFFFFF → Default #ECECEE），以极柔阴影替代厚重边框。'}
              {activeTab === 'tokens' &&
                '统一使用 --radius (8px)、--field-radius (12px) 与语义色变量，一键切换暗色模式与品牌主题色。'}
              {activeTab === 'motion' &&
                '所有可点击元素内置 cubic-bezier(0.22, 1, 0.36, 1) 回弹动效，响应迅速且无多余拖沓。'}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--default)] px-2.5 py-1 text-[12px] font-medium text-[var(--foreground)]">
              <Check className="h-3 w-3 text-emerald-500" /> Tailwind v4
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-medium text-[var(--accent)]">
              <Bell className="h-3 w-3" /> Accessible
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--default)] px-2.5 py-1 text-[12px] font-medium text-[var(--muted)]">
              TypeScript
            </span>
          </div>
        </section>
      </div>

      {/* 3. Input & Dialog Preview */}
      <section className="hero-surface rounded-[16px] p-6">
        <h2 className="text-[15px] font-semibold text-[var(--foreground)]">Input 输入框与 Dialog 弹窗</h2>
        <p className="mt-0.5 mb-5 text-[13px] text-[var(--muted)]">12px 圆角与平滑聚焦描边</p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--foreground)]">
              组件库名称
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="例如：AuraUI / Nova Design..."
                className="h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] pl-9 pr-3 text-[13.5px] text-[var(--foreground)] placeholder:text-[var(--muted-subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--foreground)]">
              NPM 包作用域
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                defaultValue="@my-org/ui"
                className="h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] pl-9 pr-3 font-mono text-[13px] text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--separator)] pt-4">
          <span className="text-[13px] text-[var(--muted)]">
            {inputVal ? `预览品牌名：${inputVal}` : '试试点击右侧按钮体验 HeroUI 风格 Dialog'}
          </span>
          <button
            type="button"
            onClick={() => setShowDialog(true)}
            className="hero-pressable cursor-pointer rounded-full bg-[var(--foreground)] px-4 py-2 text-[13px] font-medium text-[var(--background)]"
          >
            打开 Dialog 预览
          </button>
        </div>
      </section>

      {/* 4. Accordion */}
      <section className="hero-surface rounded-[16px] p-6">
        <h2 className="mb-3 text-[15px] font-semibold text-[var(--foreground)]">Accordion 手风琴</h2>
        <div className="divide-y divide-[var(--separator)]">
          {[
            {
              q: '如何基于这套视觉风格扩展自己的组件库？',
              a: '所有核心表面、圆角、阴影和主题色均已抽象到 src/index.css 的 CSS 变量中。只需修改 --accent、--radius 与品牌名称，即可一键换肤为你的专属组件库。',
            },
            {
              q: '为什么卡片看起来很通透但不显单薄？',
              a: '关键在于 #F6F6F6 的柔和画布底色 + #FFFFFF 的纯白表面，再配合三层极细 --surface-shadow 模拟真实微抬升质感，而不是生硬的 1px 深灰边框。',
            },
            {
              q: '是否支持暗色模式与多主题色？',
              a: '支持！点击右上角主题按钮或彩色圆点，可以实时切换亮色/暗色以及 6 套强调色预设。',
            },
          ].map((item, idx) => {
            const isOpen = openAccordion === idx;
            return (
              <div key={item.q} className="py-3 first:pt-1 last:pb-1">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[14px] font-medium text-[var(--foreground)]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 pr-6 text-[13.5px] leading-relaxed text-[var(--muted)]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dialog Preview Overlay */}
      {showDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-xs"
          onClick={() => setShowDialog(false)}
        >
          <div
            className="hero-overlay w-full max-w-[400px] rounded-[20px] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-[17px] font-semibold text-[var(--foreground)]">
                创建你的组件库模板
              </h3>
              <button
                type="button"
                onClick={() => setShowDialog(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--default)] text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
              该 Dialog 使用了与 HeroUI 一致的 20px 圆角与多层柔和投影（overlay-shadow），兼具克制感与现代精致度。
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowDialog(false)}
                className="hero-pressable cursor-pointer rounded-full bg-[var(--default)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setShowDialog(false)}
                className="hero-pressable cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-foreground)',
                }}
              >
                确认体验
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
