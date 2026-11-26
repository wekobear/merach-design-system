import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Globe,
  Grid2x2,
  Layers,
  LayoutTemplate,
  Link2,
  Map,
  Menu,
  Monitor,
  Moon,
  Paintbrush,
  Palette,
  QrCode,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Wand2,
  X,
} from 'lucide-react';
import { HeroWordmark } from './components/HeroLogo';
import { HeroShowcaseCard } from './components/HeroShowcaseCard';
import { ComponentShowcase } from './components/ComponentShowcase';
import { DesignTokensView } from './components/DesignTokensView';
import { QrPreviewModal, SearchModal } from './components/Modals';
import {
  ACCENT_PRESETS,
  INTRO_TOC,
  LLM_PROMPT_MARKDOWN,
  NATIVE_SIDEBAR,
  type AccentKey,
  type PageId,
  type Platform,
} from './data/navigation';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

function renderSidebarIcon(icon?: string) {
  const cls = 'h-[15px] w-[15px] shrink-0 text-[var(--muted)]';
  switch (icon) {
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.7} />;
    case 'rocket':
      return <Rocket className={cls} strokeWidth={1.7} />;
    case 'grid':
      return <Grid2x2 className={cls} strokeWidth={1.7} />;
    case 'layout':
      return <LayoutTemplate className={cls} strokeWidth={1.7} />;
    case 'map':
      return <Map className={cls} strokeWidth={1.7} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case 'code':
      return <Code2 className={cls} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.7} />;
    case 'palette':
      return <Palette className={cls} strokeWidth={1.7} />;
    case 'paintbrush':
      return <Paintbrush className={cls} strokeWidth={1.7} />;
    case 'wand':
      return <Wand2 className={cls} strokeWidth={1.7} />;
    case 'motion':
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case 'box':
      return <Box className={cls} strokeWidth={1.7} />;
    default:
      return null;
  }
}

export function App() {
  const [platform, setPlatform] = useState<Platform>('native');
  const [activeNavId, setActiveNavId] = useState<string>('intro');
  const [activePage, setActivePage] = useState<PageId>('intro');
  const [lang, setLang] = useState<'CN' | 'EN'>('CN');
  const [darkMode, setDarkMode] = useState(false);
  const [accent, setAccent] = useState<AccentKey>('default');
  const [activeToc, setActiveToc] = useState<string>(INTRO_TOC[0].id);

  // Dropdowns & Modals
  const [promptCopied, setPromptCopied] = useState(false);
  const [promptMenuOpen, setPromptMenuOpen] = useState(false);
  const [accentMenuOpen, setAccentMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedAnchor, setCopiedAnchor] = useState<string | null>(null);
  const [installCopied, setInstallCopied] = useState(false);

  const promptRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Sync dark & accent attributes on html
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add('dark');
    else html.classList.remove('dark');
    html.setAttribute('data-accent', accent);
  }, [darkMode, accent]);

  // Global Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setQrOpen(false);
        setPromptMenuOpen(false);
        setAccentMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close popovers on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (promptRef.current && !promptRef.current.contains(target)) setPromptMenuOpen(false);
      if (accentRef.current && !accentRef.current.contains(target)) setAccentMenuOpen(false);
      if (langRef.current && !langRef.current.contains(target)) setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Scroll spy for intro TOC
  useEffect(() => {
    if (activePage !== 'intro') return;
    const onScroll = () => {
      const scrollY = window.scrollY + 130;
      let current = INTRO_TOC[0].id;
      for (const item of INTRO_TOC) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollY) {
          current = item.id;
        }
      }
      setActiveToc(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(LLM_PROMPT_MARKDOWN).catch(() => {});
    setPromptCopied(true);
    setPromptMenuOpen(false);
    setTimeout(() => setPromptCopied(false), 1800);
  };

  const handleCopyAnchor = (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedAnchor(id);
    setTimeout(() => setCopiedAnchor(null), 1400);
  };

  const cycleAccent = () => {
    const idx = ACCENT_PRESETS.findIndex((a) => a.key === accent);
    const next = ACCENT_PRESETS[(idx + 1) % ACCENT_PRESETS.length];
    setAccent(next.key);
  };

  const navigateTo = (pageId: PageId, navId?: string) => {
    setActivePage(pageId);
    if (navId) {
      setActiveNavId(navId);
    } else {
      const mappedNav: Partial<Record<PageId, string>> = {
        intro: 'intro',
        'quick-start': 'quick-start',
        components: 'components',
        'design-principles': 'design-principles',
        colors: 'colors',
        theming: 'theming',
        button: 'comp-button',
        switch: 'comp-switch',
        input: 'comp-input',
        tabs: 'comp-tabs',
        accordion: 'comp-accordion',
        dialog: 'comp-dialog',
      };
      if (mappedNav[pageId]) setActiveNavId(mappedNav[pageId]!);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentAccentObj = ACCENT_PRESETS.find((a) => a.key === accent) || ACCENT_PRESETS[0];

  const isComponentPage =
    activePage === 'components' ||
    activePage === 'button' ||
    activePage === 'switch' ||
    activePage === 'input' ||
    activePage === 'tabs' ||
    activePage === 'accordion' ||
    activePage === 'dialog';

  const SidebarContent = (
    <div className="flex h-full flex-col px-4 pb-8 pt-5">
      {/* Logo */}
      <button
        type="button"
        onClick={() => navigateTo('intro', 'intro')}
        className="mb-5 flex w-fit cursor-pointer items-center px-1.5 text-left"
      >
        <HeroWordmark size="sm" />
      </button>

      {/* Platform Switcher: 网页 | 移动端 */}
      <div className="mb-6 inline-flex w-fit items-center rounded-full bg-[var(--default)] p-[3px]">
        <button
          type="button"
          onClick={() => setPlatform('web')}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium transition-all duration-150 ${
            platform === 'web'
              ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--surface-shadow)]'
              : 'text-[var(--muted)] hover:text-[var(--foreground)]'
          }`}
        >
          <Globe className="h-3.5 w-3.5" strokeWidth={1.7} />
          <span>{lang === 'CN' ? '网页' : 'Web'}</span>
        </button>
        <button
          type="button"
          onClick={() => setPlatform('native')}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium transition-all duration-150 ${
            platform === 'native'
              ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--surface-shadow)]'
              : 'text-[var(--muted)] hover:text-[var(--foreground)]'
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" strokeWidth={1.7} />
          <span>{lang === 'CN' ? '移动端' : 'Native'}</span>
        </button>
      </div>

      {/* Scrollable Navigation Sections */}
      <nav className="sidebar-scroll flex-1 space-y-5 overflow-y-auto pr-1" aria-label="文档导航">
        {NATIVE_SIDEBAR.map((group) => (
          <div key={group.title}>
            <div className="mb-1.5 px-2.5 text-[12px] font-medium text-[var(--muted-subtle)]">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.external) {
                          window.open('https://heroui.com', '_blank', 'noopener,noreferrer');
                          return;
                        }
                        if (item.pageId) {
                          navigateTo(item.pageId, item.id);
                        }
                      }}
                      className={`group flex h-[30px] w-full cursor-pointer items-center justify-between rounded-[8px] px-2.5 text-[13px] transition-colors ${
                        isActive
                          ? 'bg-[var(--default)] font-medium text-[var(--foreground)]'
                          : 'font-normal text-[var(--foreground)]/85 hover:bg-[var(--default)]/60 hover:text-[var(--foreground)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {renderSidebarIcon(item.icon)}
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.external && (
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-[var(--muted-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                      {item.badge && (
                        <span
                          className={`ml-2 shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px] font-medium ${
                            item.badge === '更新'
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'text-[var(--muted-subtle)]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Top Floating Utility Header Bar (Matches HeroUI's minimalist right-aligned pill cluster) */}
      <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between bg-[var(--background)]/85 px-4 backdrop-blur-md lg:pointer-events-none lg:fixed lg:inset-x-0 lg:bg-transparent lg:px-6 lg:backdrop-blur-none">
        {/* Mobile left trigger + logo */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="打开菜单"
            className="hero-pill flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
          >
            <Menu className="h-4 w-4" />
          </button>
          <HeroWordmark size="sm" />
        </div>

        {/* Desktop spacer */}
        <div className="hidden lg:block" />

        {/* Right Floating Pill Controls (Search | GitHub 3.7k | CN v | Monitor + Accent Orb v) */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Search circle pill */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="搜索文档 (⌘K)"
            title="搜索文档 (⌘K)"
            className="hero-pill flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            <Search className="h-[15px] w-[15px]" strokeWidth={1.8} />
          </button>

          {/* GitHub stars pill */}
          <a
            href="https://github.com/heroui-inc/heroui-native"
            target="_blank"
            rel="noreferrer"
            className="hero-pill hidden h-[34px] items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium text-[var(--foreground)] sm:inline-flex"
          >
            <GithubIcon className="h-[15px] w-[15px]" />
            <span>3.7k</span>
          </a>

          {/* Language Dropdown Pill */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              className="hero-pill inline-flex h-[34px] cursor-pointer items-center gap-1 rounded-full px-3 text-[12.5px] font-medium text-[var(--foreground)]"
            >
              <span>{lang}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[var(--muted)]" />
            </button>
            {langMenuOpen && (
              <div className="hero-overlay absolute right-0 mt-2 w-28 rounded-[12px] p-1">
                {(['CN', 'EN'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setLang(code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-1.5 text-[12.5px] transition-colors ${
                      lang === code
                        ? 'bg-[var(--default)] font-medium text-[var(--foreground)]'
                        : 'text-[var(--muted)] hover:bg-[var(--default)]/60 hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span>{code === 'CN' ? '简体中文' : 'English'}</span>
                    {lang === code && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Mode + Accent Color Combined Pill */}
          <div ref={accentRef} className="relative flex items-center rounded-full bg-[var(--pill-bg)] p-[3px]">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? '切换亮色模式' : '切换暗色模式'}
              aria-label="切换明暗主题"
              className="flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
            >
              {darkMode ? (
                <Moon className="h-[14px] w-[14px]" />
              ) : (
                <Monitor className="h-[14px] w-[14px]" />
              )}
            </button>

            <span className="mx-0.5 h-3.5 w-[1px] bg-[var(--border)]" />

            <button
              type="button"
              onClick={() => setAccentMenuOpen((v) => !v)}
              title="切换主题强调色"
              aria-label="选择主题颜色"
              className="flex h-[28px] cursor-pointer items-center gap-1 rounded-full px-1.5 transition-colors hover:bg-[var(--surface)]"
            >
              <span
                className="relative flex h-[17px] w-[17px] items-center justify-center overflow-hidden rounded-full shadow-xs"
                style={{
                  background: `linear-gradient(135deg, #d4d4d8 0%, #d4d4d8 48%, ${currentAccentObj.color} 50%, ${currentAccentObj.color} 100%)`,
                }}
              />
              <ChevronDown className="h-3 w-3 text-[var(--muted)]" />
            </button>

            {accentMenuOpen && (
              <div className="hero-overlay absolute right-0 top-[42px] w-48 rounded-[14px] p-1.5">
                <div className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)]">
                  选择主题预设
                </div>
                {ACCENT_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => {
                      setAccent(preset.key);
                      setAccentMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-[12.5px] transition-colors ${
                      accent === preset.key
                        ? 'bg-[var(--default)] font-medium text-[var(--foreground)]'
                        : 'text-[var(--foreground)]/80 hover:bg-[var(--default)]/60'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ backgroundColor: preset.color }}
                      />
                      <span>{preset.label}</span>
                    </span>
                    {accent === preset.key && <Check className="h-3.5 w-3.5 text-[var(--accent)]" />}
                  </button>
                ))}
                <div className="my-1 border-t border-[var(--separator)]" />
                <button
                  type="button"
                  onClick={() => {
                    setDarkMode((d) => !d);
                    setAccentMenuOpen(false);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-[12.5px] text-[var(--muted)] hover:bg-[var(--default)]/60 hover:text-[var(--foreground)]"
                >
                  <span className="flex items-center gap-2">
                    {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    <span>{darkMode ? '切换亮色模式' : '切换暗色模式'}</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="relative h-full w-[276px] bg-[var(--background)] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="hero-pill absolute right-3 top-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full"
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main 3-Column Documentation Grid */}
      <div className="mx-auto flex max-w-[1440px]">
        {/* Left Sticky Sidebar (264px matching HeroUI) */}
        <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 lg:block">
          {SidebarContent}
        </aside>

        {/* Center Article Area */}
        <main className="min-w-0 flex-1 px-5 pb-24 pt-8 sm:px-10 lg:px-14 lg:pt-[76px]">
          <article className="mx-auto max-w-[760px]">
            {activePage === 'intro' && (
              <>
                {/* Title Row with Copy Prompt Split Button + Prev/Next */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.022em] text-[var(--foreground)]">
                    {lang === 'CN' ? '介绍' : 'Introduction'}
                  </h1>

                  <div className="flex items-center gap-2">
                    {/* Split Pill: 复制提示词 | v */}
                    <div ref={promptRef} className="relative inline-flex items-center rounded-full bg-[var(--pill-bg)]">
                      <button
                        type="button"
                        onClick={handleCopyPrompt}
                        className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-l-full pl-3.5 pr-2.5 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--pill-hover)]"
                      >
                        {promptCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 text-[var(--muted)]" />
                        )}
                        <span>{promptCopied ? '已复制' : lang === 'CN' ? '复制提示词' : 'Copy Prompt'}</span>
                      </button>
                      <span className="h-3.5 w-[1px] bg-[var(--border)]" />
                      <button
                        type="button"
                        onClick={() => setPromptMenuOpen((v) => !v)}
                        aria-label="更多提示词操作"
                        className="inline-flex h-[32px] cursor-pointer items-center justify-center rounded-r-full pl-2 pr-2.5 text-[var(--muted)] transition-colors hover:bg-[var(--pill-hover)] hover:text-[var(--foreground)]"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>

                      {promptMenuOpen && (
                        <div className="hero-overlay absolute right-0 top-[38px] z-20 w-48 rounded-[12px] p-1">
                          <button
                            type="button"
                            onClick={handleCopyPrompt}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-2 text-[12.5px] text-[var(--foreground)] hover:bg-[var(--default)]"
                          >
                            <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
                            <span>复制为 Markdown</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPromptMenuOpen(false);
                              navigateTo('colors', 'colors');
                            }}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-2 text-[12.5px] text-[var(--foreground)] hover:bg-[var(--default)]"
                          >
                            <Palette className="h-3.5 w-3.5 text-[var(--muted)]" />
                            <span>查看 Design Tokens</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Prev / Next Circle Buttons */}
                    <button
                      type="button"
                      disabled
                      aria-label="上一页"
                      className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[var(--pill-bg)]/55 text-[var(--muted-subtle)] opacity-60"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('quick-start', 'quick-start')}
                      aria-label="下一页：快速开始"
                      title="下一页：快速开始"
                      className="hero-pill flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full text-[var(--foreground)]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Subtitle Lead */}
                <p className="mt-3 text-[16px] leading-[1.6] text-[var(--muted)]">
                  {lang === 'CN'
                    ? '开源 React Native UI 组件库，用于构建美观且易于访问的移动界面。'
                    : 'Open-source React Native UI library for building beautiful and accessible mobile interfaces.'}
                </p>

                {/* Body Intro Paragraph */}
                <p className="mt-7 text-[15px] leading-[1.75] text-[var(--foreground)]/90">
                  HeroUI Native 是基于{' '}
                  <a
                    href="https://tailwindcss.com"
                    target="_blank"
                    rel="noreferrer"
                    className="docs-link"
                  >
                    Tailwind v4
                  </a>{' '}
                  与{' '}
                  <a
                    href="https://uniwind.dev"
                    target="_blank"
                    rel="noreferrer"
                    className="docs-link"
                  >
                    Uniwind
                  </a>{' '}
                  的 React Native 组件库，并面向现代移动端技术栈。每个组件都带有流畅动画、精致细节与内置无障碍支持，开箱即用，亦可深度定制。
                </p>

                {/* Right-aligned Scan QR Preview Pill */}
                <div className="mt-6 mb-3.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    className="hero-pill inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium text-[var(--foreground)]"
                  >
                    <QrCode className="h-3.5 w-3.5 text-[var(--muted)]" />
                    <span>{lang === 'CN' ? '扫码预览' : 'Scan to Preview'}</span>
                  </button>
                </div>

                {/* Iconic Hero Showcase Card with iPhone Mockup */}
                <HeroShowcaseCard
                  platform={platform}
                  onOpenComponents={() => navigateTo('components', 'components')}
                  onCycleAccent={cycleAccent}
                />

                {/* Section 1: 为什么选择 HeroUI Native？ */}
                <section id="why-heroui-native" className="mt-12 scroll-mt-24">
                  <h2 className="group flex items-center gap-2 text-[18.75px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>为什么选择 HeroUI Native？</span>
                    <button
                      type="button"
                      onClick={() => handleCopyAnchor('why-heroui-native')}
                      aria-label="复制锚点链接"
                      className="cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      {copiedAnchor === 'why-heroui-native' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </h2>

                  <ul className="mt-4 space-y-3 text-[15px] leading-[1.72] text-[var(--foreground)]/88">
                    {[
                      ['默认即美观', '专业观感开箱即有，无需额外堆样式。'],
                      ['无障碍优先', '遵循移动端无障碍最佳实践，内置合理的焦点管理、触控可达性与读屏支持。'],
                      ['高度可组合', '每个组件由可替换的子部件构成；按需改动，其余保持不变。'],
                      ['开发者友好', '类型完备的 API、可预期的模式与出色的自动补全。'],
                      ['持续维护', '由团队负责更新、修复与新特性；你只需升级依赖。'],
                      ['轻量按需', '支持 Tree-shaking，仅打包实际使用的部分。'],
                      ['面向未来', '兼容最新 Expo，并通过 Uniwind 建立在 Tailwind v4 之上，同时便于 AI 辅助开发。'],
                    ].map(([title, desc]) => (
                      <li key={title} className="flex items-start gap-2.5">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-subtle)]" />
                        <span>
                          <strong className="font-semibold text-[var(--foreground)]">{title}</strong>
                          ：{desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Section 2: 一个精心打造的组件库，而非复制粘贴 */}
                <section id="crafted-library" className="mt-12 scroll-mt-24">
                  <h2 className="group flex items-center gap-2 text-[18.75px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>一个精心打造的组件库，而非复制粘贴</span>
                    <button
                      type="button"
                      onClick={() => handleCopyAnchor('crafted-library')}
                      aria-label="复制锚点链接"
                      className="cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      {copiedAnchor === 'crafted-library' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </h2>

                  <p className="mt-3.5 text-[15px] leading-[1.72] text-[var(--foreground)]/88">
                    复制粘贴的代码在依赖停滞时会变成维护负担。
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.72] text-[var(--foreground)]/88">
                    HeroUI Native 则不同，它是与你共同演进的组件库：
                  </p>

                  <ul className="mt-3.5 space-y-2 text-[15px] leading-[1.7] text-[var(--foreground)]/88">
                    {[
                      '自动更新和修复',
                      '无需额外工作即可获得新功能',
                      '组件与 React Native、Tailwind 与移动平台保持同步',
                      '深度定制，而非浅层主题调整',
                      '面向代码生成的 AI 友好 API',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-subtle)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Section 3: HeroUI 生态 */}
                <section id="ecosystem" className="mt-12 scroll-mt-24">
                  <h2 className="group flex items-center gap-2 text-[18.75px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>HeroUI 生态</span>
                    <button
                      type="button"
                      onClick={() => handleCopyAnchor('ecosystem')}
                      aria-label="复制锚点链接"
                      className="cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      {copiedAnchor === 'ecosystem' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        title: 'HeroUI v3（Web）',
                        desc: '基于 Tailwind CSS v4 的 React 组件',
                        badge: 'Web',
                        action: () => {
                          setPlatform('web');
                          navigateTo('components', 'components');
                        },
                      },
                      {
                        title: 'HeroUI Native（移动端）',
                        desc: '面向 React Native 的美观组件',
                        badge: 'Native',
                        action: () => navigateTo('components', 'components'),
                      },
                      {
                        title: 'HeroUI Chat',
                        desc: '自然语言生成应用，用对话创建应用',
                        badge: 'AI',
                        action: () => navigateTo('design-principles', 'design-principles'),
                      },
                      {
                        title: '面向 LLM 的 UI',
                        desc: '全新平台与 MCP 即将推出',
                        badge: '预览',
                        action: () => navigateTo('colors', 'colors'),
                      },
                    ].map((eco) => (
                      <button
                        key={eco.title}
                        type="button"
                        onClick={eco.action}
                        className="hero-surface hero-pressable group flex cursor-pointer flex-col items-start rounded-[14px] p-4 text-left transition-all"
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-[14px] font-semibold text-[var(--foreground)]">
                            {eco.title}
                          </span>
                          <span className="rounded-full bg-[var(--default)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--muted)]">
                            {eco.badge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                          {eco.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Section 4: 常见问题 */}
                <section id="faq" className="mt-12 scroll-mt-24">
                  <h2 className="group flex items-center gap-2 text-[18.75px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>常见问题</span>
                    <button
                      type="button"
                      onClick={() => handleCopyAnchor('faq')}
                      aria-label="复制锚点链接"
                      className="cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      {copiedAnchor === 'faq' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </h2>

                  <div className="mt-4 space-y-5 text-[15px] leading-[1.7]">
                    {[
                      ['HeroUI Native 是否免费？', '是的，基于 Apache License 2.0 完全免费且开源。'],
                      ['是否可用于生产？', '可以。HeroUI v3 已经稳定，可放心用于生产环境。'],
                      ['能否自定义组件？', '可以。可更新默认样式与动画，或重新组合子部件；每个插槽都可定制。'],
                      ['是否支持 TypeScript？', '完整类型定义，IDE 体验与自动补全良好。'],
                      ['无障碍方面如何？', '遵循移动端无障碍最佳实践，内置焦点管理、触控可达性与读屏支持。'],
                    ].map(([q, a]) => (
                      <div key={q}>
                        <div className="font-semibold text-[var(--foreground)]">{q}</div>
                        <div className="mt-0.5 text-[var(--foreground)]/82">{a}</div>
                      </div>
                    ))}
                    <div>
                      <div className="font-semibold text-[var(--foreground)]">是否有 Figma 资源？</div>
                      <div className="mt-0.5 text-[var(--foreground)]/82">
                        有！欢迎访问我们的设计系统：
                        <a
                          href="https://www.figma.com/community/file/1546526812159103429"
                          target="_blank"
                          rel="noreferrer"
                          className="docs-link"
                        >
                          HeroUI Figma Kit V3
                        </a>
                        。
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 5: 参与其中 */}
                <section id="get-involved" className="mt-12 scroll-mt-24">
                  <h2 className="group flex items-center gap-2 text-[18.75px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>参与其中</span>
                    <button
                      type="button"
                      onClick={() => handleCopyAnchor('get-involved')}
                      aria-label="复制锚点链接"
                      className="cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      {copiedAnchor === 'get-involved' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </h2>

                  <p className="mt-3 text-[15px] text-[var(--foreground)]/88">
                    加入社区、分享反馈或参与贡献：
                  </p>
                  <ul className="mt-3 space-y-2 text-[15px]">
                    {['GitHub Discussions', 'Discord', 'X/Twitter', '贡献指南'].map((link) => (
                      <li key={link} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted-subtle)]" />
                        <a
                          href="#get-involved"
                          onClick={(e) => e.preventDefault()}
                          className="docs-link"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[13.5px] text-[var(--muted)]">
                    HeroUI Native 采用 Apache License 2.0 发布。
                  </p>
                </section>

                {/* Bottom Next Page Card */}
                <div className="mt-12 flex justify-end border-t border-[var(--separator)] pt-6">
                  <button
                    type="button"
                    onClick={() => navigateTo('quick-start', 'quick-start')}
                    className="hero-surface hero-pressable group flex cursor-pointer items-center gap-3 rounded-[14px] px-5 py-3.5 text-right"
                  >
                    <div>
                      <div className="text-[11.5px] text-[var(--muted)]">下一页</div>
                      <div className="text-[14.5px] font-semibold text-[var(--foreground)]">
                        快速开始
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--foreground)]" />
                  </button>
                </div>
              </>
            )}

            {activePage === 'quick-start' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between gap-4">
                  <h1 className="text-[30px] font-semibold tracking-[-0.022em] text-[var(--foreground)]">
                    快速开始
                  </h1>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('intro', 'intro')}
                      className="hero-pill flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('components', 'components')}
                      className="hero-pill flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-[16px] leading-relaxed text-[var(--muted)]">
                  只需几步，即可在项目中使用与 HeroUI 同源的 Tailwind v4 语义化视觉系统，或以此作为你自有组件库的起点。
                </p>

                <div className="hero-surface overflow-hidden rounded-[16px]">
                  <div className="flex items-center justify-between border-b border-[var(--separator)] px-4 py-2.5">
                    <span className="font-mono text-[12px] text-[var(--muted)]">Terminal</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText('npm install heroui-native uniwind tailwindcss').catch(() => {});
                        setInstallCopied(true);
                        setTimeout(() => setInstallCopied(false), 1600);
                      }}
                      className="hero-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium"
                    >
                      {installCopied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      <span>{installCopied ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[var(--foreground)]">
                    <code>npm install heroui-native uniwind tailwindcss</code>
                  </pre>
                </div>

                <div className="hero-surface rounded-[16px] p-6">
                  <h2 className="text-[16px] font-semibold text-[var(--foreground)]">下一步建议</h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
                    点击左侧 <strong className="text-[var(--foreground)]">组件</strong> 或{' '}
                    <strong className="text-[var(--foreground)]">颜色</strong>，查看已经复刻完成的交互式基础组件与完整 CSS Design Tokens。
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTo('components', 'components')}
                      className="hero-pressable cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                    >
                      浏览组件预览 →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('colors', 'colors')}
                      className="hero-pressable cursor-pointer rounded-full bg-[var(--default)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)]"
                    >
                      查看颜色与变量
                    </button>
                  </div>
                </div>
              </div>
            )}

            {isComponentPage && <ComponentShowcase focusSection={activePage} />}

            {(activePage === 'colors' || activePage === 'theming' || activePage === 'design-principles') && (
              <DesignTokensView
                accent={accent}
                onSelectAccent={setAccent}
                dark={darkMode}
                onToggleDark={() => setDarkMode((d) => !d)}
              />
            )}
          </article>
        </main>

        {/* Right Sticky TOC & Promo Column (228px matching HeroUI) */}
        <aside className="sticky top-0 hidden h-screen w-[244px] shrink-0 px-4 pt-[76px] xl:block">
          {activePage === 'intro' ? (
            <div>
              <div className="mb-3 text-[12.5px] font-medium text-[var(--muted)]">本页目录</div>
              <ul className="space-y-2.5 text-[12.5px] leading-[1.45]">
                {INTRO_TOC.map((item) => {
                  const isActive = activeToc === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveToc(item.id)}
                        className={`block transition-colors ${
                          isActive
                            ? 'font-medium text-[var(--foreground)]'
                            : 'text-[var(--muted-subtle)] hover:text-[var(--foreground)]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div>
              <div className="mb-3 text-[12.5px] font-medium text-[var(--muted)]">快速跳转</div>
              <ul className="space-y-2 text-[12.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('intro', 'intro')}
                    className="cursor-pointer text-[var(--muted-subtle)] hover:text-[var(--foreground)]"
                  >
                    返回介绍页
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('components', 'components')}
                    className="cursor-pointer text-[var(--muted-subtle)] hover:text-[var(--foreground)]"
                  >
                    组件交互预览
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('colors', 'colors')}
                    className="cursor-pointer text-[var(--muted-subtle)] hover:text-[var(--foreground)]"
                  >
                    设计变量与主题
                  </button>
                </li>
              </ul>
            </div>
          )}

          {/* Promo Card: 使用 HeroUI Pro 更快构建 */}
          <div
            className="mt-7 rounded-[18px] p-5 transition-colors"
            style={{ backgroundColor: 'var(--promo-bg)' }}
          >
            <div className="text-[14px] font-semibold leading-[1.45] text-[var(--foreground)]">
              使用 HeroUI
              <br />
              Pro 更快构建
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)]">
              组件、模板与 AI 工具
            </p>
            <button
              type="button"
              onClick={() => navigateTo('components', 'components')}
              className="hero-surface hero-pressable mt-4 inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[var(--foreground)]"
            >
              <span>探索 Pro</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </aside>
      </div>

      {/* Modals */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={(id) => navigateTo(id)}
      />
      <QrPreviewModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}

export default App;
