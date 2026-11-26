export type PageId =
  | 'intro'
  | 'quick-start'
  | 'components'
  | 'design-principles'
  | 'colors'
  | 'theming'
  | 'button'
  | 'switch'
  | 'input'
  | 'tabs'
  | 'accordion'
  | 'dialog';

export type Platform = 'web' | 'native';

export type AccentKey = 'default' | 'sky' | 'lavender' | 'mint' | 'rose' | 'mono';

export interface AccentPreset {
  key: AccentKey;
  label: string;
  color: string;
  ring: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { key: 'default', label: 'Default 蓝', color: '#006FEE', ring: 'rgba(0,111,238,0.28)' },
  { key: 'sky', label: 'Sky 天青', color: '#0284C7', ring: 'rgba(2,132,199,0.28)' },
  { key: 'lavender', label: 'Lavender 薰衣草', color: '#7828C8', ring: 'rgba(120,40,200,0.28)' },
  { key: 'mint', label: 'Mint 薄荷绿', color: '#17C964', ring: 'rgba(23,201,100,0.28)' },
  { key: 'rose', label: 'Rose 玫瑰红', color: '#F31260', ring: 'rgba(243,18,96,0.28)' },
  { key: 'mono', label: 'Mono 极简黑', color: '#18181B', ring: 'rgba(24,24,27,0.25)' },
];

export interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  pageId?: PageId;
  badge?: string;
  external?: boolean;
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export const NATIVE_SIDEBAR: SidebarGroup[] = [
  {
    title: '快速开始',
    items: [
      { id: 'intro', label: '介绍', icon: 'book', pageId: 'intro' },
      { id: 'quick-start', label: '快速开始', icon: 'rocket', pageId: 'quick-start' },
      { id: 'components', label: '组件', icon: 'grid', pageId: 'components' },
      { id: 'design-principles', label: '设计原则', icon: 'layout', pageId: 'design-principles' },
      { id: 'roadmap', label: '路线图', icon: 'map', external: true },
      { id: 'releases', label: '发布说明', icon: 'sparkles', pageId: 'quick-start' },
    ],
  },
  {
    title: '手册',
    items: [
      { id: 'provider', label: 'Provider', icon: 'code', pageId: 'quick-start' },
      { id: 'portal', label: 'Portal', icon: 'layers', pageId: 'quick-start' },
      { id: 'colors', label: '颜色', icon: 'palette', pageId: 'colors' },
      { id: 'theming', label: '主题', icon: 'paintbrush', pageId: 'theming' },
      { id: 'styling', label: '样式', icon: 'wand', pageId: 'design-principles' },
      { id: 'animation', label: '动画', icon: 'motion', pageId: 'components' },
      { id: 'composition', label: '组合', icon: 'box', pageId: 'design-principles' },
    ],
  },
  {
    title: '代理用户界面',
    items: [
      { id: 'llms-txt', label: 'LLMs.txt', pageId: 'quick-start' },
      { id: 'mcp-server', label: 'MCP 服务器', pageId: 'quick-start' },
      { id: 'agent-skills', label: 'Agent Skills', pageId: 'quick-start' },
      { id: 'agents-md', label: 'AGENTS.md', badge: '预览', pageId: 'quick-start' },
      { id: 'design-md', label: 'DESIGN.md', badge: '预览', pageId: 'colors' },
    ],
  },
  {
    title: '组件',
    items: [
      { id: 'comp-button', label: 'Button 按钮', pageId: 'button' },
      { id: 'comp-switch', label: 'Switch 开关', badge: '更新', pageId: 'switch' },
      { id: 'comp-input', label: 'Input 输入框', badge: '更新', pageId: 'input' },
      { id: 'comp-tabs', label: 'Tabs 标签页', pageId: 'tabs' },
      { id: 'comp-accordion', label: 'Accordion 手风琴', pageId: 'accordion' },
      { id: 'comp-dialog', label: 'Dialog 对话框', badge: '更新', pageId: 'dialog' },
    ],
  },
];

export const INTRO_TOC = [
  { id: 'why-heroui-native', label: '为什么选择 HeroUI Native?' },
  { id: 'crafted-library', label: '一个精心打造的组件库，而非复制粘贴' },
  { id: 'ecosystem', label: 'HeroUI 生态' },
  { id: 'faq', label: '常见问题' },
  { id: 'get-involved', label: '参与其中' },
];

export const LLM_PROMPT_MARKDOWN = `# HeroUI Native — 介绍

开源 React Native UI 组件库，用于构建美观且易于访问的移动界面。

HeroUI Native 是基于 Tailwind v4 与 Uniwind 的 React Native 组件库，并面向现代移动端技术栈。每个组件都带有流畅动画、精致细节与内置无障碍支持，开箱即用，亦可深度定制。

## 核心视觉规范 (Design Tokens)
- Background: #F6F6F6 (Dark: #0A0A0C)
- Surface: #FFFFFF (Dark: #141417)
- Default Pill: #ECECEE (Dark: #1F1F24)
- Accent: #006FEE
- Surface Shadow: 0 2px 4px rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.06), 0 0 1px rgba(0,0,0,.06)
- Radius: 8px / Field Radius: 12px`;
