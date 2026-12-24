# Merach Design System 设计与研发规范

> **版本**：v1.0（对齐 Merach 官网首页 `DESIGN_SPEC_V1` 与品牌 VI 终版）
> **首页方案 3** 的基础变量、控件与交互见 [第 8.4 节](#84-首页方案-3) 和 [双端实测对照](docs/homepage-v3.md)。全库的默认 md 按钮已采用响应式高度与 6px 圆角。
>
> **适用范围**：Merach 麦瑞克官网、商城、运营活动页、Web 应用及 AI 辅助前端研发
> **代码入口**：`@/components/merach-ui`（75 个公开 React + TypeScript 组件，零 `todo` 基础组件）
> **AI 速查与注册表**：[llms.txt](./llms.txt) · [manifest.json](./src/components/merach-ui/manifest.json)

---

## 1. 设计理念与原子架构

### 1.1 核心原则：灵活 · 降噪 · 统一

| 原则 | 设计要求 | 工程落地 |
| --- | --- | --- |
| **灵活（Flexible）** | 通过原子组合与插槽机制适配官网、商城、运动课程与营销活动，避免为单一业务硬编码特例组件。 | 统一 `className` / `style` 透传、受控与非受控双模式（`useControllableState`）、清晰插槽（`icon` / `extra` / `footer` / `action`）。 |
| **降噪（Minimal）** | 摒弃花哨大圆角与高饱和大色块，以黑白灰中性空间衬托运动硬件质感与核心转化动作。 | 浅色以 `#FFFFFF` / `#F9F8F5` / `#F6F6F6` 构筑克制底色，星河蓝 `#14C3FF` 严格控制在 **≤ 6%** 面积。 |
| **统一（Consistent）** | 按 Design Tokens 和 React 组件接口复用设计，已关联 Figma 的条目可对照源文件。 | 全站强制共享 `src/index.css` CSS 变量、`MERACH` 常量、[llms.txt](./llms.txt) 与 [manifest.json](./src/components/merach-ui/manifest.json)。 |

### 1.2 五层原子设计体系（共 91 项规范）

```text
Atoms (10)       → Logo、Colors、Typography、Layout、Radius、Icon、Effects、Material、Image、Watermark
Molecules (44)   → 通用按钮(3)、输入类(7)、选择类(12)、数据展示(6)、局部导航(6)、通知反馈(10)
Organisms (32)   → 通用复合组件(16)、商城展示与导购(10)、业务区块(6)
Templates (2)    → Teaser 预热活动模版、EDM 电子邮件行销
Pages (3)        → Home page 首页方案 3、Campaign 落地页、EDM 邮件完整稿
```

---

## 2. 品牌标识规范（Logo）

- **官方资源路径**：`public/assets/logo/`（全部本地化 SVG，禁止引用临时外链）。
- **标识体系**：英文标准字（MERACH）、中文标准字（麦瑞克）、M 图形标、中英文标准组合、App 多形态图标、国家体育总局训练局联名标与 M 辅助图形。
- **组合比例与安全区**：
  - 图形标与文字组合遵循官方高度比例 **`1.25x`**（横向主组合）与 **`1.1x`**（紧凑/联名组合）。
  - 四周保留不小于字母 `M` 高度 50% 的净空安全区，禁止拉伸、倾斜、加描边或置于低对比度杂乱背景上。
  - 深色背景（`#000000` / `#040507` / `#111111`）必须使用纯白反白版 Logo；浅色背景使用纯黑标准版。

---

## 3. 色彩体系与无障碍标准（Colors & WCAG 2.1）

### 3.1 品牌色彩比例纪律

- **中性无彩色（≥ 90%）**：纯白 `#FFFFFF`、暖白 `#F9F8F5`、中性灰 `#F6F6F6`、纯黑 `#000000` / 暗夜黑 `#101820` 承担主视觉与阅读层次。
- **星河蓝品牌强调色 `#14C3FF`（≤ 6%）**：仅用于主品牌转化时刻（如「开始燃脂」、选中指示、核心数据高亮与 3D 展台径向光），**严禁作为大面积页面背景**。
- **科技光 / 辅助装饰与性能色（≤ 3%–30%）**：用于运动数据维度区分（燃脂、功率、静音、速度），不喧宾夺主。

### 3.2 核心 Design Tokens（`src/index.css`）

| 类别 | Token | 浅色值 | 暗色值 | 用途 |
| --- | --- | --- | --- | --- |
| **主操作 / 文本** | `--merach-black` / `--foreground` | `#000000` / `#18181B` | `#FFFFFF` / `#FAFAFA` | 主标题、实心主按钮、选中 Tab |
| **辅助说明文本** | `--merach-gray-7` | `#5F646A` | `#D4D4D8` | 正文次级说明、未选中 Tab（WCAG AA 5.97:1） |
| **次要弱化文本** | `--muted` | `#65656E` | `#9898A1` | 辅助描述、表单 helperText（WCAG AA 5.34:1） |
| **装饰 / 禁用灰** | `--merach-gray-6` / `--merach-gray-5` | `#97999B` / `#B1B3B3` | `#9898A1` / `#71717A` | 仅用于禁用态或非功能装饰，**禁止用于常规可读正文** |
| **品牌主色** | `--merach-primary` | `#14C3FF` | `#14C3FF` | 品牌点缀、焦点环、实底配纯黑字（10.28:1 AAA） |
| **品牌链接文字** | `--merach-primary-text` | `#0077A8` | `#14C3FF` | 浅色表面品牌链接（白底 5.00:1 AA），悬停加深至 `#006B99` 并加下划线（白底 5.89:1 AA）；淡蓝底配 `#006B99`（5.00:1 AA） |
| **三阶浅色表面** | `--merach-white` / `--merach-gray-1` / `--merach-gray-surface` | `#FFFFFF` / `#F9F8F5` / `#F6F6F6` | `#141417` / `#161619` / `#141417` | 纯白卡片、暖白搜索/展台、中性灰画布 |
| **深色专题表面** | `--merach-studio-dark` / `--merach-drawer-dark` | `#040507` / `#111111` | `#040507` / `#111111` | 3D 硬件展台背景、移动端深色导航抽屉 |
| **分割线 / 边框** | `--merach-gray-3` / `--separator` | `#D9D9D6` / `#E9E9EC` | `rgba(255,255,255,0.14)` / `0.07` | 卡片描边、输入框默认边框、Tab 底轨 |

### 3.3 运动性能与语义色板（WCAG 2.1 AA/AAA 实测达标）

| 语义 | 实底背景 + 文字 | 实底对比度 | 浅色淡底文字（`10%–12%` 底） | 浅色淡底对比度 | 暗色淡底文字 |
| --- | --- | --- | --- | --- | --- |
| **主操作 Primary** | `#000000` + `#FFFFFF` | **21.00:1 (AAA)** | `#18181B` | **16.39:1 (AAA)** | `#FAFAFA` |
| **品牌 Brand** | `#14C3FF` + `#000000` | **10.28:1 (AAA)** | `#006B99`（纯白/灰链接 `#0077A8`） | **5.00:1 (AA)** | `#14C3FF` (`7.37:1`) |
| **功率 / 成功 Success** | `#08D994` + `#000000` | **11.36:1 (AAA)** | `#066A50` | **6.01:1 (AA)** | `#08D994` (`8.03:1`) |
| **燃脂 / 促销 Warning** | `#FF7049` + `#000000` | **7.67:1 (AAA)** | `#B93812` | **5.13:1 (AA)** | `#FF7049` (`5.72:1`) |
| **错误 / 危险 Danger** | `#D32F2F` + `#FFFFFF` | **4.98:1 (AA)** | `#B71C1C` | **5.88:1 (AA)** | `#FF6B66` (`6.09:1`) |
| **速感 / 信息 Info** | `#179DFC` + `#000000` | **7.26:1 (AAA)** | `#006B99` | **5.00:1 (AA)** | `#179DFC` |

> **红线规则**：
> 1. **禁止白字压星河蓝 `#14C3FF`**（对比度仅 `2.04:1`，严重不达标），星河蓝实底按钮、徽标、标签必须配纯黑字 `#000000`。
> 2. **功能性文本与点缀色严格区分**：所有可读文字、按钮、链接、导航项必须 ≥ `4.5:1`（AA）；`#14C3FF` 装饰光晕、`#D9D9D6` 装饰分割线、禁用态 `opacity: 0.40` 属于允许低对比度的视觉点缀或豁免项。

---

## 4. 字体与排版规范（Typography）

- **主字体族**：全端统一开源可商用无衬线字体 **Inter Variable（300–800，OFL 1.1）**，中文回退 `PingFang SC` → `Hiragino Sans GB` → `Microsoft YaHei`。
- **OpenType 特性**：全局启用 `font-feature-settings: "cv02", "cv03", "cv04", "cv11"`；所有价格、时长、心率、卡路里、阻力档位、日期、表格数字、分页码必须加 `tabular-nums`（`font-variant-numeric: tabular-nums`）防止数字跳动。
- **字重层级**：`400 Regular`（正文） / `500 Medium`（按钮、导航、标签） / `600 SemiBold`（小标题、卡片标题、数据强调） / `700 Bold`（营销主 KV 标题）。
- **负字距规则**：大号展示标题与按钮/Tab 导航统一收紧字距 **`letter-spacing: -0.02em`**，增强工业级紧凑利落感。
- **首页方案 3** 采用 `--merach-v3-h1`、`--merach-v3-title` 和 `--merach-v3-body`。正文基线为 14–16px，字号和行高均取整。md 按钮和首页分段栏用 600 字重、正常字距，首屏主标题手机用 500、桌面用 600。

---

## 5. 圆角规范（Radius）

Merach 视觉气质为**利落克制的专业运动工程美学**，严禁无节制套用全圆角大胶囊：

| 层级 | Token | 圆角值 | 适用组件与场景 |
| --- | --- | --- | --- |
| **翻页反馈** | `--merach-arrow-radius` | **`0px`** | `CarouselControls` 翻页箭头 |
| **通用操作** | `--merach-radius-btn` | **`6px`** | 默认 md、首屏、套餐、品牌和弹窗操作按钮 |
| **表单与订阅** | `--merach-radius-form`、`--merach-button-radius-subscribe`、`--merach-input-radius-subscribe` | **`8px`** | Form 内的 Input，以及 `Input` 和 `Button` 的 `subscribe` 场景 |
| **微圆角 · 紧凑控件** | `--merach-radius-control` | **`4px`** | `Button`（sm、lg、场景、App）、`Input`（旧版紧凑输入）、`InputNumber`、`InputTag`、`Select`、`Cascader`、`DatePicker`、`TimePicker`、`ColorPicker`、`TreeSelect`、`Tag`（默认角标）、`Checkbox`、`Pagination`、`Tooltip`、`Menu` 选中块、内嵌媒体图 |
| **标准圆角 · 展台与卡片** | `--merach-radius-card` | **`6px`** | `Card`、`ProductCard`、`Alert`、`Notification`、`Upload` 拖拽区、`Table` / `List` / `Descriptions` / `Transfer` / `Calendar` / `Carousel` 容器、所有下拉与 `Popover` / `Popconfirm` 浮层面板 |
| **大圆角 · 强浮层弹窗** | `--merach-radius-modal` | **`16px`** | `Dialog` 模态弹窗（`.modal-card`）、`Drawer` 顶部/底部抽屉外露角（左右侧抽屉贴边 `0px` 直角） |
| **胶囊与正圆 · 特定交互** | `--merach-radius-pill` | **`200px` / `50%`** | `Search` 通用胶囊搜索栏、`Input shape="pill"` 旧版邮件订阅框、`Tag shape="pill"` 搜索推荐词、`Toast` / `Message` 黑底白字轻提示、`Carousel` 圆形箭头、`Avatar` / `Badge` / `Switch` |

> **关键约束**：
> - **内圆角 ≤ 外圆角**：如 `ProductCard` 外层 `6px`，内部图片区与角标 `4px`。
> - 通用按钮以 1px 边框对齐同尺寸的实心与描边操作。手机套餐的白色次操作为 40px，黑色主操作为 38px，分别遵循 HTML 的两条规则。

---

## 6. 布局、断点与间距节奏（Layout）

### 6.1 三端模块净距

相邻模块的内容边缘之间只算一次净距。用父级 gap 或一侧留白实现，避免上下叠加。未指定时用 `--merach-space-default`，即 Medium。单位均为 px。

| 档位 | Token | PC 1440 | PC 1920 | MO 390 | 用例 |
| --- | --- | ---: | ---: | ---: | --- |
| None | `--merach-space-none` | 0 | 0 | 0 | 公告、导航、首屏 |
| Small | `--merach-space-small` | 48 | 48 | 24 | 热点到套餐 |
| Medium | `--merach-space-medium` | 64 | 64 | 32 | 分类、规格、评价 |
| Large | `--merach-space-large` | 72 | 96 | 64 | 场景、商详概览 |

≤767 用 MO 390，768–1679 用 PC 1440，≥1680 用 PC 1920。原 `--merach-v3-block` 与 `--merach-v3-section` 分别映射到 Medium 与 Large。在 [Layout](http://127.0.0.1:5178/?doc=atom-layout) 可直接比较三档净距。

### 6.2 网格、触控与数字

- 按 `--merach-grid` 的 8px 排布，以 `--merach-v3-step` 的 4px 微调，固定尺寸、字号与行高取整。控件 4px、按钮和卡片 6px、表单 8px、弹层 16px。保留既有显式形状和场景预设。
- 页边距由 `--merach-v3-gutter` 控制。390 / 1440 / 1920 分别为 16 / 180 / 240px，内容宽 358 / 1080 / 1440px。卡片间距独立使用 `--merach-v3-gap`，小于 1280 时为 12px，1280–1679 为 16px，≥1680 为 20px。
- 常规触控至少 44 × 44px。分页点热区高 44px，平分相邻间隙，首尾向外扩，视觉间距保持不变。
- 金额、数量和倒计时均用 `tabular-nums`。Price、购物袋数量与 `role="timer"` 自带等宽数字，独立文案使用 `.tabular-nums`。小数与整数同字号。

---

## 7. 效果、层级与动效规范（Effects）

### 7.1 阴影与材质

- **卡片默认无阴影**：生成界面时，`Card` 与 `ProductCard` 在静置状态下**默认不带投影**，仅通过官网三阶表面色（`#FFFFFF` / `#F9F8F5` / `#F6F6F6`）与 `1px` `--merach-gray-3` 细描边区分层级。
- **卡片官方投影参数（PC 悬浮 / 指定常驻）**：
  - 浅色模式：`--merach-shadow-card` / `--merach-shadow-card-hover` = **`0 4px 16px 0 rgba(156, 164, 172, 0.3)`**（设计稿参数：`X: 0`，`Y: 4`，`模糊: 16`，`扩展: 0`，`#9CA4AC` @ `30%`）。
  - 暗色模式：`0 4px 16px 0 rgba(0, 0, 0, 0.45)`。
  - **触发条件**：仅在 **PC 端精准指针悬浮**（`@media (hover: hover) and (pointer: fine)`，`hoverable` 或 `shadow="hover"`，可配合 `translateY(-3px)` 抬升），或**特定重点卡片有明确需求时**（显式传入 `shadow="always"`）使用。
- **模态强投影**：`--merach-shadow-modal: 0 24px 60px rgba(0, 0, 0, 0.24)` + 遮罩 `backdrop-filter: blur(4px)`。
- **吸顶毛玻璃**：Sticky Header 滚动后启用 `backdrop-filter: blur(12px)`；深色 Hero 描边按钮 `outline-white` 启用 `backdrop-filter: blur(2px)`。

### 7.2 动效曲线与交互反馈

- **短促交互**：`--merach-transition-fast: 0.2s ease`（通用按钮按下保持尺寸，首页黑白 CTA 用背景色和内描边反馈）。
- **面板与位移**：`--merach-transition-med: 0.35s cubic-bezier(0.22, 1, 0.36, 1)`（卡片抬升、抽屉滑入、轮播切换、折叠面板）。
- **键盘焦点环**：全站交互控件禁用默认浏览器虚线，统一 **`focus-visible: outline: 2px solid #14C3FF; outline-offset: 2px`**；输入框聚焦采用 `#14C3FF` 边框 + `20%` 星河蓝外环。
- **减弱动效尊重**：所有位移动画统一使用 `motion-safe:`，自动尊重系统 `prefers-reduced-motion`。

### 7.3 Z-Index 四级层级栈

| 层级 | `z-index` | 用途 |
| --- | --- | --- |
| 媒体叠层 | `2 – 10` | Hero 渐变遮罩、ProductCard 角标、Watermark 水印 |
| 浮层下拉 | `40 – 50` | Dropdown、Select、Popover、Tooltip、DatePicker |
| 吸顶导航 | `60` | 桌面 / 移动端 Sticky Header |
| 模态与抽屉 | `100` | Dialog、Drawer、全屏搜索与灯箱预览 |
| 全局轻提示 | `120` | Message / MessageList 顶部提示，商城 Toast 位于底部 |

---

## 8. 组件库全景清单（75 个公开组件）

> 统一导入路径：`import { Button, Card, Table, ... } from '@/components/merach-ui';`
> 应用入口需引入：`import './index.css';`

### 8.1 原子层 Atoms（工具与媒体保护）

| 组件 / 工具 | 核心能力与默认约束 |
| --- | --- |
| `MERACH` / `cn` / `useControllableState` | 官方色彩与圆角常量、类名拼接、受控/非受控状态统一 Hook |
| `Image` | 固定 `aspectRatio` 防抖动、懒加载脉冲占位、错误回退、可选全屏灯箱预览（默认 `4px` 圆角） |
| `Watermark` | SSR 安全 SVG `mask-image` 平铺保护水印，自动适配深浅主题、旋转外接框防裁切 |

### 8.2 分子层 Molecules（基础交互控件）

| 分组 | 组件列表 | 关键设计约束 |
| --- | --- | --- |
| **通用按钮** | `Button`、`Link`、`Empty` | `Button` 默认 md 两端圆角 `6px`，手机高 38px、桌面高 44px，含 `white` / `outline-white` 深色 Hero 变体；`Link` 浅色品牌青 `#0077A8` |
| **输入类** | `Input`、`InputNumber`、`Search`、`AutoComplete`、`InputTag`、`Upload`、`SubscribeForm` | 表单默认 `4px`，`Input preset="subscribe"` 和订阅按钮用 `8px`。官网 `Search` 与旧版订阅输入用 `200px` 暖白胶囊（`#F9F8F5`）；`Upload` 为 `6px` 虚线拖拽区 |
| **选择类** | `Checkbox` / `CheckboxGroup`、`Radio` / `RadioGroup`、`Switch`、`Rate`、`Slider`、`Dropdown`、`Select`、`Cascader`、`TimePicker`、`DatePicker`、`ColorPicker`、`TreeSelect` | `RadioGroup variant="bundle"` 按套餐档位分列，选项圆角 `4px`。其他触发器使用 `4px`，浮层面板统一 `6px` + Escape/点击外部关闭；数值、日期与时间全部 `tabular-nums` |
| **数据展示** | `Avatar`、`Badge`、`Tag`、`Progress`、`Price` | `Tag` 默认 `4px` 角标（可选 `pill`）；`Badge` 品牌实底配纯黑字；`Price` 促销价使用 AA 深暖橙 `#B93812` |
| **局部导航** | `Tabs`、`Breadcrumb`、`Steps`、`Anchor`、`Pagination`、`CarouselControls` | `Tabs` 默认官网极简下划线（`line`：`#D9D9D6` 底轨 + `#000000` 激活条）；`Anchor` `1px` 左轨 + `2px` 激活指示 |
| **通知反馈** | `Dialog`、`Drawer`、`Alert`、`Toast`、`Message` / `MessageList`、`Notification`、`Popover`、`Popconfirm`、`Tooltip`、`Result`、`Skeleton` | `Dialog` `16px` / `max-w-[520px]`；`Drawer` 支持 `tone="dark"`（`#111111`）；`Toast`/`Message` 为 `200px` 黑底白字胶囊（`z-[120]`）；`Notification`/`Popover`/`Popconfirm` 为 `6px` 浮层 |

### 8.3 组织层 Organisms（复合组件与业务区块）

| 组件 | 核心能力与默认约束 |
| --- | --- |
| `Menu` | 垂直/水平双模式、折叠图标栏、内置 `#111111` 深色导航模式，垂直激活态 `4px` 实心反色块 |
| `PageHeader` | 面包屑、返回按钮（`4px`）、标题/标签、右侧操作与底部扩展槽 |
| `Form` / `FormItem` | Context 驱动垂直/水平表单、规则校验（`required`/`minLength`/`pattern`/自定义校验）与 AA 错误提示 |
| `Transfer` | 双栏穿梭框（`6px` 面板、`4px` 复选框与移动按钮）、内置搜索与 `tabular-nums` 计数 |
| `Card` | `6px` 圆角、`white`/`warm`/`neutral` 三阶官网表面、**默认无阴影**，`shadow` 支持 `none`/`hover`/`always`，`hoverable` 启用 `-3px` 抬升与 PC 悬浮投影（`0 4px 16px 0 rgba(156,164,172,0.3)`） |
| `ProductCard` | `6px` 外框 + `4px` 媒体区与角标 + 评分 + 性能指标进度条 + 促销价 + 等高双按钮；默认静置无阴影，PC 鼠标悬浮呈现官方投影（支持 `shadow` 切换） |
| `Table` | 泛型数据表格、`6px` 外框、列排序（`aria-sort`）、行多选、斑马纹/边框/紧凑模式、数字列右对齐 `tabular-nums` |
| `List` | 结构化列表（头像/标题/描述/元信息/操作），支持可点击整行与分割线开关 |
| `Descriptions` | 硬件参数规格表（`6px` 外框、`#F9F8F5` 标签底、支持 `span` 跨列与 1/2/3 列布局） |
| `Collapse` | `grid-template-rows` 无抖动高度过渡、手风琴单开/多开与 `extra` 插槽 |
| `Comment` | 商品评价与社区评论（星级、已购徽标、点赞状态、嵌套官方回复左轨） |
| `Carousel` | `6px` 主视觉轮播、平滑位移动画、圆形箭头、自动播放（悬停/聚焦暂停）与键盘切换 |
| `Timeline` | 物流/固件/训练记录时间轴（左排/交替、`tabular-nums` 时间戳、带图标的非纯色语义节点） |
| `Tree` | 完整 `role="tree"` / `roving-tabindex` 键盘树、父子联动勾选与连接线模式 |
| `Calendar` | 运动打卡月历（`6px` 容器、周一首列、多色调事件胶囊 / 紧凑圆点、`4px` 黑底选中日） |

### 8.4 首页方案 3

整页预览只放在页面层。组件文档仅展示本组件的用法与交互。首页通过 `preset`、`variant` 和 `.mv3-` 样式按需启用浅色主题。内容由调用方传入，图片裁切、示例价格和页面跳转留在 [页面示例](src/components/v3/HomepageDemo.tsx)。一次渲染一个 H1，模块用 H2，卡片及热点说明用 H3。

| 设计变量或控件 | 手机 390px | 桌面 1920px |
| --- | --- | --- |
| 内容宽 / `--merach-v3-gutter` | 358 / 16px | 1440 / 240px |
| `--merach-v3-section` / `--merach-v3-block` / `--merach-v3-gap` | 64 / 32 / 12px | 96 / 64 / 20px |
| Inter 首屏 H1、常规 H2 字号与行高 | 32/36、32/32px | 56/68、48/58px |
| 通用 `Button` md 高度 / 圆角 | 38 / 6px | 44 / 6px |
| `Button preset="pdp"` / `sticky` 最低高度 | 48 / 48px | 56 / 48px |
| `Link preset="hero"` 高度 / 间距 | 38 / 8px | 46 / 16px |
| `hero` 宽高，圆角 6px | 120 × 38px | 140 × 44px |
| `bundle` 主操作、`brand` 高度，圆角 6px | 38 / 38px | 56 / 48px |
| `bundle` 白色次操作高度 / 圆角 | 40 / 6px | 56 / 6px |
| `scene`、`app` 高度，圆角 4px | 48 / 48px | 47 / 56px |
| `subscribe` 输入框和按钮高度，圆角 8px | 53 / 42px | 60 / 60px |
| `dialog` 操作高度 / 圆角 | 46 / 6px | 46 / 6px |
| `nav` 按钮 / 图标边长，按钮圆角 0px | 44 / 21px | 44 / 24px |
| `Search preset="store"` 高度 / 圆角 | 45 / 4px | 45 / 4px |
| `Avatar` 直径与 `Rate` 五星尺寸，`preset="review"` | 30px，55 × 9px | 35px，65 × 11px |
| 场景卡 / 评价卡圆角 | 4 / 8px | 6 / 6px |
| `Tabs variant="segmented"` 分类 / 场景 / 评价 | 宽 225 / 315 / 234px | 宽 246 / 342 / 246px |

- 首屏两端均为 `<Button preset="hero">Shop Now</Button>` 在前，Learn More 使用 `outline`，深色图片使用 `outline-white`。套餐主操作用 `primary`，白底次操作用 `white`。主购 Buy now 黑底白字，悬停 `#14C3FF` 蓝底黑字。Add to cart 使用 `outline`，白底黑字黑边，悬停黑底白字黑边。按下保持尺寸。白底按钮悬停 `#E3E9ED`，按下 `#D6E1E8`。悬停保持不透明，键盘聚焦用 3px 外描边与 2px 白色间隔。品牌操作仍可选 `variant="brand"` 星河蓝底黑字。
- `Button` 的 `--merach-button-height` 和 `--merach-button-radius` 直接用于默认 md。`shape="rounded"` 固定 4px，`shape="pill"` 固定 200px。指定 `preset` 时场景规格优先。App 跳转用 `Link preset="app"`。首屏跳转用 `Link preset="hero"` 配 `.mv3-hero-links`，宽随文字、描边向内。普通浅底文链从 `#0077A8` 加深到 `#006B99`，悬停显示下划线，不降低透明度。
- 独立功能文链使用 `<Link standalone>`，链接本体至少 44 × 44px，文字居中。正文随句链接保留默认行高和换行。
- 布局在 768 和 1680px 切换。内外边距按 8px 排布、4px 微调，弹性余量由列宽吸收。字号、行高和固定尺寸取整。固定圆角为 2px 的倍数，`--merach-v3-radius-sm/md/lg` 分别为 4 / 6 / 8px，弹窗沿用 16px。圆形热点、头像、播放键保留轮廓。
- 分类、场景和评价的分段栏以 `segmentSize` 区分。文字 `#080A0F`，白底跟随选中项，悬停只改光标。`CarouselControls` 箭头图标 24px，方底 40px，命中区 44px，悬停 `#E9EDF0`，按下 `#14C3FF`，键盘内描边 2px、`#0077A8`。
- `CarouselControls` 常规黑点 6 × 6px，选中为 `#14C3FF` 蓝条 18 × 6px，净距 6px。Hero 白点 8 × 8px，选中为白条 32 × 8px，净距 8px。热区各承接 3 / 4px 间隙。场景桌面配箭头，手机仅点，Hero 默认仅点。循环箭头等亮，仅禁用时变淡。
- `CardRail` 组合 `FeatureCard`、`BenefitCard` 或 `ReviewCard`。静置无投影。器械卡放大图片，场景卡反馈在按钮上，权益卡变更底色、图标和描边，优惠卡反馈在箭头方框，指南仅改变箭头颜色。`ProductCard variant="compact"` 独立响应详情点击。
- `MediaBanner` 复用 `Carousel`。`ImageHotspots` 脉冲 2 秒，`AwardStrip` 每组 28 秒，悬停和聚焦时暂停滚动。偏好减弱动态效果时关闭自动动画。
- `RadioGroup variant="bundle"` 默认保留档位网格。设置 `bundleLayout="list"` 生成带分隔线的单选列表，`selectedCount` 放置本地化计数。机型和套餐整行可选，切换时内容位置保持不变。桌面内联列表，手机 390 下每行 358 × 76px，间隔 8px，圆角 6px，选中底色 `#F5FBFF`。桌面方形勾选 20px，手机档位 16px。选中使用 `#00BEFA` 配深色勾，悬停列表文字 `#006B99`，键盘聚焦描边 2px。强制颜色模式回退原生单选。
- `BundlePicker` 用 `RadioGroup variant="bundle"` 组合 `Radio` 的 `tierLabel`、正文和 `amount`，按所选项同步图片、参数、价格和清单。`Price preset="bundle"` 通过 `tag` 放置 `Tag preset="savings"`（6px），图片折扣用 `Tag preset="discount"`（4px）。价格统一使用 `tabular-nums`。PC 1440 / PC 1920 / MO 390 下，商详正文 `pdp` 为 28 / 28 / 24px，吸底 `sticky` 为 22 / 22 / 20px，套餐 `bundle` 为 21 / 28 / 24px。动态合计可传 `aria-live="polite"`。促销文字 `#B93812` 在 `#FFF4F0` 上为 5.35∶1，划线价 `#5F646A` 在白底为 5.97∶1，均达到普通文字 AA。
- `Dialog preset="accessory"` 始终居中，宽 560 / 358px。`preset="bundle"` 桌面居中，手机默认贴底，390 × 332px（另加安全区），顶部圆角 16px，关闭键 44 × 44px。套餐默认隐藏操作区，内容过长时面板可滚动。关闭后焦点归还原触发器。
- `Dialog preset="store"` 面板上限 440px，圆角 16px，右上角关闭键 44px。`showActions={false}` 适用于搜索和菜单。`Toast preset="store"` 置于底部安全区上方 24px。
- `Dialog preset="store" position="bottom"` 在手机全宽贴底，上角 16px、下角 0，内边距 24px 16px 16px，底部叠加安全区。手机标题 22/28px，确认键高 48px。桌面保持居中，标题 24px。两端正文 16/24px。焦点在弹窗内循环，Esc、遮罩或关闭键退出后归还触发元素。开启减弱动态效果时禁用滑入。
- `Badge preset="bag"` 高 16px，数字 0 隐藏。`InputNumber preset="bag"` 组合框 46px 高、圆角 4px，内部加减按钮 44px。
- `StoreHeader` 和 `StoreFooter` 接收分组导航、搜索数据、操作与插槽。`SubscribeForm` 输入框与提交按钮间隔 8px，按钮水平内边距 20px。提交使用外部 `onSubscribe`，等待时阻止重复提交。

---

## 9. 团队协作、AI 调用与审核验收流程

### 9.1 开发者与 AI 调用约定

1. **禁止手写重复基础控件**：所有按钮、表单、浮层、表格、日历、反馈组件一律从 `@/components/merach-ui` 导入，严禁在业务页面重新拼写裸 `<button>` 或私自定义圆角/阴影。
2. **AI 研发入口**：任何 AI Coding Agent（Claude Code / Codex / Cursor / Antigravity）在接手业务开发前，应先读取：
   - [llms.txt](./llms.txt)（速查约束与组件索引）
   - [manifest.json](./src/components/merach-ui/manifest.json)（完整 Props、枚举与可编译示例）
   - 文档站右上角「Copy for LLM」按钮可直接一键复制同一份 `llms.txt`。

### 9.2 规范状态流转与上线验收清单

- **状态定义**：`todo（待建）` → `review（待审核）` → `done（已完成）`。首页方案 3 的新增组件与页面在目录中标记为 **`待审核`**，经设计负责人逐项核对视觉与交互后即可切为 `done`。
- **上线自检清单**：
  - [ ] 圆角是否符合默认规范或第 8.4 节的组件要求？
  - [ ] 浅色与暗色主题下，所有可读文本与交互按钮是否达到 WCAG 2.1 AA（`≥ 4.5:1`）？
  - [ ] 星河蓝 `#14C3FF` 占比是否 `≤ 6%`，且其上文字是否为纯黑 `#000000`？
  - [ ] 所有数字、价格、日期、时间、计数是否启用 `tabular-nums`？
  - [ ] `npm run typecheck && npm run build` 是否 0 报错通过？
