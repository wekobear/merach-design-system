# Merach Design System

Merach 官网设计规范、75 个公开 React Web 组件和交互式文档。组件按 Atoms、Molecules、Organisms 三层组织，使用 React、TypeScript、Vite 和 Tailwind CSS。

## 批次 1 · 首页与商详

在 [Layout](http://127.0.0.1:5178/?doc=atom-layout) 或组件页选择 MO 390、PC 1440、PC 1920，侧栏切回网页时恢复上一次桌面档位。四档模块净距见[布局规范](DESIGN_SYSTEM_SPEC.md#6-布局断点与间距节奏layout)。

[Button](http://127.0.0.1:5178/?doc=mol-button) 和 [Price](http://127.0.0.1:5178/?doc=mol-price-label) 共用 `pdp` 正文和 `sticky` 吸底预设。[Link](http://127.0.0.1:5178/?doc=mol-link) 提供 Hero 跳转。[CarouselControls](http://127.0.0.1:5178/?doc=mol-carousel-controls) 区分常规和首屏两种分页点。[RadioGroup](http://127.0.0.1:5178/?doc=mol-radio) 的整行选择可放在 [Dialog](http://127.0.0.1:5178/?doc=mol-dialog) 的套餐抽屉内。

## 首页方案 3

整页预览统一放在[页面层 → Home page 首页方案 3](http://localhost:5178/?doc=page-homepage)，支持自适应、390px、1440px、1920px 与全屏查看。选择组件可定位到对应区块。组件详情仅展示当前组件的示例、参数和 TSX，例如[套餐选配](http://localhost:5178/?doc=org-bundle-picker)。购物袋、账户、评价详情与订阅只在本地演示。

[按钮](http://localhost:5178/?doc=mol-button)、[圆角](http://localhost:5178/?doc=atom-radius)、[分段栏](http://localhost:5178/?doc=mol-tabs)、[套餐单选](http://localhost:5178/?doc=mol-radio) 和 [订阅](http://localhost:5178/?doc=mol-subscribe-form) 均提供独立示例。可切换手机与桌面基准，按钮页直接显示浏览器读到的高度、圆角、字号和行高。

[组件提取对照表、修改清单和实测记录](docs/homepage-v3.md) · [桌面截图](docs/homepage-v3/homepage-1920.jpg) · [手机截图](docs/homepage-v3/homepage-390.jpg)

## 本地运行

需要 Node.js 20.19+（20.x）或 22.12+。按锁文件安装依赖。

```sh
npm ci
npm run dev
```

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动文档站，默认端口 5178 |
| `npm run check:ui` | 核对注册表、编译 TSX 示例并检查 V3 样式中的固定像素值 |
| `npm run typecheck` | 检查 TypeScript 类型和未使用声明 |
| `npm run build` | 通过类型检查后构建至 `dist/` |
| `npm run preview` | 预览生产构建 |
| `npm run test:primitives` | 在内存中从公开入口编译原子、分子示例，直接检查组件的响应式样式 |
| `npm run test:v3` | 使用已有 dist，执行基础组件测试、双宽屏文档切换和整页交互测试 |
| `npm run build:pages` | 本地验证 `/merach-design-system/` 子路径构建 |

[原子与分子逐项复核](docs/homepage-v3/primitives.md)记录双端结果。指定 `V3_HTML=/path/to/homepage/v3.html npm run test:primitives` 可用完整原型目录直接比对浏览器计算样式。

交互测试默认使用已安装的 Chrome。也可先运行 `npx playwright install chromium`，再执行 `BROWSER_CHANNEL=chromium npm run test:v3`。指定 `SCREENSHOTS=./output/v3 npm run test:v3` 可保存截图。子路径构建后使用 `GITHUB_PAGES=true npm run test:v3`。

## 目录

| 路径 | 内容 |
| --- | --- |
| `src/components/merach-ui/` | 组件、类型与公开入口 `index.ts` |
| `src/components/` | 组件文档、设计规范和文档站页面模块 |
| `src/data/navigation.ts` | 原子设计目录、审核状态和「Copy for LLM」入口 |
| `src/index.css` | 主题、首页设计 token 和交互样式 |
| [DESIGN_SYSTEM_SPEC.md](DESIGN_SYSTEM_SPEC.md) | 官网设计规范 |
| `src/components/v3/` | 首页组合示例、示例数据和可交互文档 |
| `public/assets/` | Merach 品牌素材 |

## 组件调用

```tsx
import { Button, Card } from '@/components/merach-ui';

export function TrainingCard() {
  return (
    <Card title="训练计划" footer={<Button>继续训练</Button>}>
      查看本周进度
    </Card>
  );
}
```

通用 `Button` 默认 md 手机高 38px、桌面高 44px，两端圆角均为 6px。显式 `shape="rounded"` 保持 4px。十种场景用 `preset` 选择，具体尺寸见[对照表](docs/homepage-v3.md#按钮尺寸)。独立输入控件和标签为 4px 圆角，Form 内输入框、订阅输入和订阅提交按钮为 8px，卡片与 Alert 为 6px，Dialog 为 16px，胶囊输入与 Toast 为 200px。星河蓝 `#14C3FF` 在实底上配黑字，浅色表面上的品牌正文使用 `#0077A8`。使用现有变体、插槽和 token 组合页面。

[llms.txt](llms.txt) 是组件调用速查，也是应用内「Copy for LLM」复制的内容。完整 props、默认值、约束和示例见 [manifest.json](src/components/merach-ui/manifest.json)，实现与类型可从组件源文件核对。
