# MERACH 首页方案 3 · 组件提取与验收

在 [merach-design-system](https://github.com/wekobear/merach-design-system/tree/9ab6d0e9fe4f2a86d625302350a075eb1f2c852b) 上补充 **12 个组件**，其中分子层 2 个、组织层 10 个。扩展 **16 个既有组件**，其中 15 个分子组件、1 个组织组件。通用 md 按钮在手机端直接应用 38px 高、6px 圆角。公开组件从 63 个增至 75 个。原子设计目录共 91 项，包含设计规范、模板与页面。

启动 `npm run dev` 后，进入[页面层 → Home page 首页方案 3](http://localhost:5178/?doc=page-homepage)。整页预览集中在此处，可选择 21 个组件定位区块。原子、分子及组织层的文档无需加载整页。示例、参数和可复制的 TSX 保留在对应组件下。链接使用仓库默认端口。可查看[侧栏中的唯一整页入口](homepage-v3/pages-navigation.jpg)。

## 2026-12-24 · 首页与商详批次 1

按批准稿对齐首页 `7799bb0` 与商详 `77d1689`，套餐行对应 `6431:1575`。公开入口仍为 75 个组件。下表是当前规范，文末原型对照与历史截图用于追溯早期方案。

| 交互文档 | PC 1440 / PC 1920 | MO 390 | 操作与预期 |
| --- | --- | --- | --- |
| [Layout](http://127.0.0.1:5178/?doc=atom-layout) | 0 / 48 / 64 / 72 或 96 | 0 / 24 / 32 / 64 | 只量相邻模块净距。None、Small、Medium（默认）、Large，按 8px 排布、4px 微调 |
| [Button](http://127.0.0.1:5178/?doc=mol-button) | 正文 56，吸底 48，首屏 140 × 44 | 正文与吸底均 48，首屏 120 × 38 | `primary` 黑底白字悬停变 #14C3FF 蓝底黑字，`outline` 白底黑字黑边悬停变黑底白字黑边。按下不缩小 |
| [CarouselControls](http://127.0.0.1:5178/?doc=mol-carousel-controls) | 场景配 40 × 40 箭头，循环时等亮 | 仅分页点 | 常规黑点 6 × 6 → 蓝条 18 × 6，净距 6。Hero 白点 8 × 8 → 白条 32 × 8，净距 8。热区高 44，平分间隙，首尾向外扩 |
| [RadioGroup](http://127.0.0.1:5178/?doc=mol-radio) | 内联列表 | 358 × 76，净距 8，圆角 6 | `variant="bundle" bundleLayout="list"` 整行单选，选中底 #F5FBFF。切换不挤动文字与价格 |
| [Price](http://127.0.0.1:5178/?doc=mol-price-label) | 正文 28，吸底 22，套餐 21 / 28 | 正文 24，吸底 20，套餐 24 | `pdp`、`sticky`、`bundle` 均保持小数同字号。金额、数量和倒计时使用 tabular-nums |
| [Dialog](http://127.0.0.1:5178/?doc=mol-dialog) | 配件居中宽 560，套餐居中宽 440 | 配件居中宽 358，套餐贴底 390 × 332 | `accessory` 与 `bundle` 关闭键为 44 × 44，外露角 16。Esc、遮罩、关闭键退出后焦点回到原按钮 |
| [Link](http://127.0.0.1:5178/?doc=mol-link) | 高 46，净距 16 | 高 38，净距 8 | `preset="hero"` 配 `.mv3-hero-links`，宽随文案，描边向内。浅底功能文链 #0077A8 → #006B99 并加下划线，白底对比度 5.00 → 5.89 |

`Dialog preset="store" position="bottom"` 继续支持带确认键的手机底部抽屉。选择「确认套餐」可体验编辑后确认，选择「选择套餐」可体验紧凑列表。安全区叠加到底部，短屏内容滚动，减弱动态效果时取消滑入。

### 历史整页截图

| 组件库实际渲染 | 390px 手机布局 | 1920px 桌面布局 |
| --- | --- | --- |
| 整页 | [390 × 8888](homepage-v3/homepage-390.jpg) | [1920 × 9376](homepage-v3/homepage-1920.jpg) |
| 首屏 | [390 × 844](homepage-v3/hero-390.jpg) | [1920 × 1080](homepage-v3/hero-1920.jpg) |
| 页面层整页预览 | [手机模式](homepage-v3/library-390.jpg) | [桌面模式](homepage-v3/library-1920.jpg) |

## 基础组件验收

[原子层与分子层逐项复核](homepage-v3/primitives.md)覆盖 10 项原子文档和 44 项分子文档。[独立组件计算样式](homepage-v3/primitives.json)来自仅导入组件公开入口和 `src/index.css` 的测试，不载入文档站和首页布局。

从 [Button](http://localhost:5178/?doc=mol-button) 的「通用」开始，不传 `preset` 即可验证默认按钮。文档站左侧「移动端 / 网页」与页面「MO · 手机 390 / PC · 桌面 1440 / PC · 桌面 1920」共用同一状态。手机示例区最大宽度为 390px，桌面示例按所选的 1440 或 1920px 基准在文档列内排版。组件尺寸不缩放，Button 两处读数均取自浏览器的计算样式。套餐档位的手机深色背景仅用于 Radio 文档，商城原有配色保持不变。

新增响应式示例时，组件逻辑使用 `usePhone()`，组件样式使用 `@variant merach-phone` 和 `--merach-v3-viewport`。文档的 `ExampleViewport` 同时提供 React 上下文、`data-merach-viewport` 和 `data-merach-width`，整页 iframe 及业务代码按实际视口切换。`npm run test:v3` 在固定 1440 × 900 和 1920 × 1080 窗口中验证 PC → MO → PC，再单独验证真实窗口断点。

| 独立示例 | 手机 390px | 桌面 1920px |
| --- | --- | --- |
| 默认 md | [38px 高、6px 圆角](homepage-v3/button-390.jpg) | [44px 高、6px 圆角](homepage-v3/button-1920.jpg) |
| 首屏主操作 | [Shop Now](homepage-v3/button-hero-390.jpg) | [Shop Now](homepage-v3/button-hero-1920.jpg) |

文档站宽屏下的手机基准示例包括[圆角与点击反馈](homepage-v3/atom-radius.jpg)、[分段栏](homepage-v3/mol-tabs.jpg)、[套餐单选](homepage-v3/mol-radio.jpg)和[输入框](homepage-v3/mol-input-field.jpg)。[订阅表单](homepage-v3/mol-subscribe-form-390.jpg)和[独立套餐选配](homepage-v3/bundle-component-390.jpg)为 390px 视口。

### 按钮尺寸

单位为 CSS px。下表是单行文案的实测高度和圆角。指定 `preset` 后以所选场景为准。未指定时，`sm` 和 `lg` 的高度为 32 和 48，圆角为 4。显式 `shape="rounded"` 为 4，`shape="pill"` 为 200。

| 用法 | 手机高度 | 桌面高度 | 圆角 |
| --- | ---: | ---: | ---: |
| `<Button>` 默认 md | 38 | 44 | 6 |
| `preset="hero"` 首屏两种操作 | 38 | 44 | 6 |
| `preset="pdp"` 商详正文最小高度 | 48 | 56 | 6 |
| `preset="sticky"` 吸底最小高度 | 48 | 48 | 6 |
| `preset="bundle"` 加购 | 38 | 56 | 6 |
| `preset="bundle" variant="white"` 查看详情 | 40 | 56 | 6 |
| `preset="brand"` 品牌区 | 38 | 48 | 6 |
| `preset="scene"` 场景按钮 | 48 | 47 | 4 |
| `preset="app"` 图片热点区按钮、App 链接 | 48 | 56 | 4 |
| `preset="subscribe"` 提交 | 42 | 60 | 8 |
| `preset="dialog"` 弹窗主操作 | 46 | 46 | 6 |
| `preset="nav"` 导航图标按钮 | 44 | 44 | 0 |

默认 md 的桌面值来自 [V3 基础按钮](https://github.com/wekobear/merach-pages/blob/cd770b76b1979d53de03696b932bd143d8138ef0/homepage/v3.css#L52-L60)。手机将[首屏、加购和品牌共用的 38px 规则](https://github.com/wekobear/merach-pages/blob/cd770b76b1979d53de03696b932bd143d8138ef0/homepage/v3.css#L640-L651)作为组件默认值，触控区扩至 44px。套餐的[白色次按钮](https://github.com/wekobear/merach-pages/blob/cd770b76b1979d53de03696b932bd143d8138ef0/homepage/v3.css#L746)单独保留 40px。手机 390、桌面 1440 与桌面 1920 的默认 md 分别使用字号 / 行高 14 / 18、14 / 20、16 / 20，两端字重 600，左右内边距分别为 12、20。

## 组件提取对照表（初始基线）

依据交接包中的双端整页与分区截图、计算样式和 [V3 固定版本 cd770b7](https://github.com/wekobear/merach-pages/tree/cd770b76b1979d53de03696b932bd143d8138ef0/homepage)。模块与层级取自 `v3.html`，样式按 `styles.css`、`v3.css` 的加载顺序核对，事件以 `v3.js` 为准。复测了[桌面原型](https://wekobear.github.io/merach-pages/homepage/v3.html)和[手机预览](https://wekobear.github.io/merach-pages/homepage/mobile-preview.html?v=3)中实际加载的 V3。

| 原型位置 | 已有能力与缺口 | 库内实现 | 可替换内容和交互 |
| --- | --- | --- | --- |
| 全局布局与排版 | 复用品牌蓝、主色文字和卡片圆角，按角色区分 0/4/6/8/16px 圆角 | **变量** `--merach-v3-*`、`.mv3-wrap`、`.mv3-heading` | 4px 间距，固定圆角按 2px 递增。固定尺寸、字号、行高取整 |
| `.hero-actions`、套餐、场景、品牌及订阅 | 现有 `Button` 已有色彩和加载状态，缺少各场景的尺寸 | **扩展** `Button` 默认样式与 `preset` | `--merach-button-height`、`--merach-button-radius` 控制通用 md，用 `variant` 选色，`preset` 选尺寸与圆角 |
| 分类、场景、评价的 `.v3-switch` | `Tabs` 的 line / pill 有各自的悬停效果 | **扩展** `Tabs variant="segmented"` | `segmentSize` 选 category / scene / review。7 个选项悬停仅显示手型，文字保持 `#080A0F`。选中白底，方向键、Home、End 可用 |
| `.space-controls`、`.v3l-controls`、分页点 | `Carousel` 内置圆形箭头，缺少独立方形控制 | **新增分子** `CarouselControls` | `count`、`activeIndex`、`onChange`，可循环或在首尾禁用。24px 图标，40px 方底，44px 点击范围。悬停 `#E9EDF0`，按下 `#14C3FF`，键盘内描边 2px `#0077A8` |
| `.v3-items`、`.space-grid`、`.v3l-gallery` 等 | 单图轮播需补充多卡横滑、露出及末页吸附 | **新增组织** `CardRail` | `layout` 指定六种布局，接收卡片子元素。手机分类三页，场景末页右对齐。筛选项作为 `key`，切换回到首项。优惠区手机纵列，保留分页点 |
| `.v3-sale`、`.v3-nav` | 组合 `Link`、`Button`、`Badge`、`Search`、`Dialog` | **新增组织** `StoreHeader` | 配置公告、标志、导航、搜索词、菜单、地区、账户和购物袋。手机可单独传入 `menuItems` |
| `#hero`、`#brand` | 复用 `Carousel`，补充双端裁切、标题和联动操作 | **新增组织** `MediaBanner` | `slides` 传图片、替代文本与文案。`actions(slide, phone)` 返回操作组，DOM 顺序跟随视觉。整页仅一个 H1 |
| `.v3-item`、`.space-story`、`.v3l-group`、`.v3l-guide` | 按图文结构扩展 `Card` 的组合方式 | **新增组织** `FeatureCard` | 传 `src`、`title`、`description`、`onClick`。分类放大器械图，场景只操作内嵌按钮，优惠箭头出现方底，指南仅箭头变蓝。卡片静止无阴影 |
| `#system`、`.feature-pin` | 图片上需按坐标放置热点与常驻说明 | **新增组织** `ImageHotspots` | `points` 提供百分比位置与内容。示例桌面三个点，手机用 `mobileKey` 显示第三个。默认展开第三个，重复点击或 Esc 收起，脉冲 2 秒 |
| `.bundle-tiers`、`.bundle-options` | 单选项需承载档位、说明与金额 | **扩展** `RadioGroup` 和 `Radio` | `variant="bundle"` 下传入 `tierLabel`、`children`、`amount`。手机 4px 间隔，桌面 8px。键盘和点击共用原生单选 |
| `.bundle-panel` | 组合 `RadioGroup`、`Radio`、`Image`、`Price`、`Tag`、`Button` 及原生 `details` | **新增组织** `BundlePicker` | `options` 提供各档参数、图片、价格与清单。通用默认选择首个可用项，示例显式选第二档。清单桌面展开、手机收起。`onDetail` 与 `onAdd` 接收当前档数据 |
| `.bundle-total`、图片折扣 | 保留价格格式化逻辑，增加紧凑的现价、划线价、节省金额排版 | **扩展** `Price`、`Tag` | `Price preset="bundle"` 接收 `tag`。`Tag preset="savings"` 圆角 6px，`preset="discount"` 角标 4px。折扣文案由业务传入 |
| `#awards` | 补充连续滚动、暂停与静态模式 | **新增组织** `AwardStrip` | 传 `items` 与 `duration`，默认每组 28 秒。悬停或聚焦暂停，减弱动态效果时静止。复制组不重复朗读 |
| `#values` | 复用 `Card`，保留权益专属反馈 | **新增组织** `BenefitCard` | 配置图标、标题、正文和操作。悬停浅蓝底 `#F5FBFF`、蓝描边和图标变色。手机每组最多三张纵排 |
| `#smart-connectivity` | 品牌设备拼图为首页专用构图 | **扩展** `Link preset="app"` | 在 App 与优惠区传入 `href`、文案，保留原生链接与右箭头。触发操作时用 `Button preset="app"`。设备图片和定位留在页面层 |
| `.v3l-review` | 组合 `Avatar`、`Rate` 与商品插槽 | **新增组织** `ReviewCard` | 传肖像、头像、作者、评分、`onOpen` 和 `product`。播放入口和商品入口独立响应 |
| `.v3l-product` | 原 `ProductCard` 强制价格与完整电商布局 | **扩展** `ProductCard variant="compact"` | `MerachProductStripProps` 要求标题与 `onDetail`。悬停描边并突出 Learn More。默认商品卡仍要求 `price`，保留原有购买操作 |
| `#footer` | 分组链接、地区、社交、下载和订阅槽位 | **新增组织** `StoreFooter` | 链接可传 `href` 或 `onSelect`，`newsletter`、`payments`、`legal` 可替换。手机预留底部安全区 |
| `#v3Subscribe input` | 常规输入框和胶囊均与原型不同 | **扩展** `Input preset="subscribe"` | 保留 `type`、`value`、`onChange` 和错误状态，圆角 8px，双端高度 53 / 60px |
| `#v3Subscribe` | 组合 `Input`、`Button` 和邮箱校验 | **新增分子** `SubscribeForm` | 输入框与按钮间隔 8px，按钮水平内边距 20px。`onSubscribe` 支持异步，等待时防重复，失败可重试 |
| `.v3-dialog`、`.toast` | 复用焦点管理、关闭与计时 | **扩展** `Dialog`、`Toast` 的 `store` 预设 | 默认居中最大宽 440px，圆角 16px，手机可设 position="bottom" 贴底，菜单和搜索隐藏底部操作，轻提示距底部 24px |
| `.v3-dialog input`、`.v3-count`、`.cart-quantity` | 从导航和购物袋提取控件 | **扩展** `Search`、`Badge`、`InputNumber` | 搜索框 45px 高，徽标 16px 高，加减按钮 44px。支持受控查询与数量 |
| `.v3l-face`、`.v3l-stars` | 从评价卡提取头像、星级 | **扩展** `Avatar`、`Rate` 的 `review` 预设 | 随视口缩放，头像支持替换图和回退，星级默认只读 |

## 双端计算样式

单位为 CSS px。固定宽度预览使用真实视口再缩放显示。下表给出初始内容下的计算值，长文案可撑高控件。

| 项目 | 手机 390 | 桌面 1920 |
| --- | ---: | ---: |
| 常规内容宽 / 单侧留白 | 358 / 16 | 1440 / 240 |
| 首屏宽高 | 390 × 620 | 1920 × 900 |
| H1 字号 / 行高 | 32 / 36 | 56 / 68 |
| 常规 H2 字号 / 行高 | 32 / 32 | 48 / 58 |
| 黑底白字首按钮，6px 圆角 | Shop Now 120 × 38 | Shop Now 140 × 44 |
| 分类 / 场景 / 评价切换栏宽，4px 圆角 | 225 / 315 / 234 | 246 / 342 / 246 |
| 分类卡宽高 / 间距 | 183 × 172 / 12 | 272 × 252 / 20 |
| 热点说明 | 358 × 140 | 612 × 281 |
| 套餐区域 / 加购按钮 | 358 × 932 / 326 × 38 | 1440 × 679 / 528 × 56 |
| 场景卡宽高 / 圆角 | 320 × 415 / 4 | 467 × 604 / 6 |
| 权益卡宽高 / 圆角 | 358 × 154 / 6 | 278 × 154 / 6 |
| 评价卡宽高 / 圆角 | 285 × 507 / 8 | 350 × 463 / 6 |
| 推荐商品条宽高 / 圆角 | 261 × 88 / 4 | 310 × 88 / 4 |
| 订阅输入框 / 提交按钮，8px 圆角 | 245 × 53 / 87 × 42 | 279 × 60 / 91 × 60 |

390px 下，分类标题行高为 33px，场景标题为 38px，权益标题为 35px，其余常规模块沿用 32px 行高。4px 规则约束设计指定的内外边距和间隔，居中布局的自动留白按可用宽度分配。

首屏、套餐和品牌按钮的圆角为 6px，场景与 App 按钮为 4px，订阅为 8px。手机首屏与套餐主按钮视觉高度为 38px，通过伪元素扩大点击范围。头像、播放键和热点保持圆形。完整变量见 [src/index.css](../src/index.css) 与[设计规范第 8.4 节](../DESIGN_SYSTEM_SPEC.md#84-首页方案-3)。

### 计算样式差异

[双端采样文件](homepage-v3/computed.json) 将原型选择器与组件选择器逐项配对。每端 60 项，记录首个匹配元素的可见性及可见元素的宽、高、字号、字重、行高、圆角、内边距、间隔、文字色、背景色与阴影。`reference` 来自交接包，`null` 表示首个匹配项隐藏或不存在。`changes` 仅列出当前实现相对参考值的变化。测试读取两者并校验本地构建。

| 样本 | 差异及影响 |
| --- | --- |
| 分类卡和权益卡 | 复用 `Card` 后，分类的 16 / 24px 内边距和间隔、权益的 8px 间隔设在内层。外框尺寸相同 |
| 评价卡和优惠卡 | 根节点直接使用白字，原型在后代元素指定白色。优惠卡另设 `#14161A` 图片加载底色 |
| 手机热点 | 原型隐藏前两个点，组件只渲染指定点。首个匹配项因此不同，实际展开点两端均为 46 × 46 |
| 手机页脚 | 链接行从 38px 增至 44px，便于触摸。页脚从 1026px 增至 1092px |
| 其他视觉差异 | 手机多卡分页点扩大触控区，部分间隔随之增加。部分原图转为 WebP，部分图标由 Lucide 绘制。未做逐像素相等断言 |

双端均按浏览器计算色值测量。促销文字 `--merach-v3-promo-text`（`#B93812`）与 `#FFF4F0` 对比度为 5.35∶1。划线价 `--merach-v3-original-price`（`#5F646A`）与白底对比度为 5.97∶1。两组均达到普通文字 AA 的 4.5∶1 要求。

## 修改清单

| 路径 | 实际修改 |
| --- | --- |
| [src/components/merach-ui/](../src/components/merach-ui/) | 新增上表 12 个同名 TSX 文件，扩展 `Button.tsx`、`Link.tsx`、`Input.tsx`、`Radio.tsx`（含 RadioGroup）、`Tabs.tsx`、`Price.tsx`、`Tag.tsx`、`ProductCard.tsx`、`InputNumber.tsx`、`Search.tsx`、`Badge.tsx`、`Avatar.tsx`、`Rate.tsx`、`Dialog.tsx` 和 `Alert.tsx` 中的 Toast。`Image.tsx` 接入圆角变量，`Notification.tsx` 修复窄容器溢出。更新 `utils.ts`，新增内部 `usePhone.ts` |
| [src/index.css](../src/index.css)、`src/components/merach-ui/*-v3.css` | 追加响应式变量与本地 Inter 声明，按 controls、media、cards、commerce、shell 分离样式 |
| [index.ts](../src/components/merach-ui/index.ts)、[manifest.json](../src/components/merach-ui/manifest.json)、[llms.txt](../llms.txt) | 公开导出与类型、`constraints.homepageV3`、`variantProps`、`example`、`homepageExample` 和 AI 速查 |
| [src/components/v3/](../src/components/v3/) | 新增 `HomepageDemo`、`CardsDemo`、`CommerceDemo`、`ShellDemo`、`HomepageDocs`、`ComponentDocs`、`mediaSamples.tsx`、`mediaSamples.css`，以及 `shared.ts`、`catalog.ts`、`demo.css`、`documentation.css` |
| `src/main.tsx`、`src/App.tsx`、`src/data/navigation.ts`、`index.html` | 文档深链、独立预览、目录、首页入口和站点图标 |
| `src/components/{CatalogItemView,DesignTokensView,FoundationSpecsView,MerachColorsView,TypographySpecView}.tsx` | 原子层补充颜色、字体、布局、间距、圆角和交互反馈，展示真实控件与双端基准 |
| [src/components/docs/](../src/components/docs/) | `V3VisualAssets.tsx`、`MerachDocsMediaInput.tsx`、`ExampleViewport.tsx`、`V3ButtonDocs.tsx`、`V3CommerceDocs.tsx`、`V3NavigationDocs.tsx`、`V3SubscriptionDocs.tsx`、`v3-commerce.css` 和 `v3-navigation.css` 提供基础控件示例。`V3CardExamples.tsx`、`V3CommerceExamples.tsx`、`V3ShellExamples.tsx` 及配套 CSS 提供单组件交互 |
| `src/components/MerachComponentDocs.tsx`、`HeroShowcaseCard.tsx`、`Modals.tsx` | 接入新组件与现有变体预览，更新目录数字与搜索提示 |
| [public/assets/home-v3/](../public/assets/home-v3/)、`src/fonts/inter-latin.woff2` | 示例图片、图标、字体及 Inter 授权文件 |
| `package.json`、`package-lock.json`、[check-ui.mjs](../scripts/check-ui.mjs)、[test-v3.mjs](../scripts/test-v3.mjs)、[test-components.mjs](../scripts/test-components.mjs)、[test-primitives.mjs](../scripts/test-primitives.mjs) | 新增 Playwright 开发依赖、示例编译、固定像素规则检查、交互测试与截图 |
| [README.md](../README.md)、[DESIGN_SYSTEM_SPEC.md](../DESIGN_SYSTEM_SPEC.md)、`docs/homepage-v3.md` 和 `docs/homepage-v3/` | 更新使用说明、设计规范、对照表、双端与独立组件截图及计算样式样本 |

## 构建与交互验证

| 本地检查 | 结果 |
| --- | --- |
| `npm run check:ui` | 通过。核对 75 项注册信息、编译 91 个 TSX 示例，并检查 V3 样式中可静态解析的固定像素声明。动态值另做浏览器采样 |
| `npm run typecheck`、`npm run build` | 通过。TypeScript 无报错，Vite 成功生成 `dist/` |
| `npm run build:pages`、`GITHUB_PAGES=true npm run test:v3` | 通过。在本机验证 `/merach-design-system/` 子路径及资源加载 |
| `npm run test:v3` | 通过。Chrome 检查 320、375、390、430、767、768、1024、1280、1440、1679、1920px 下的响应式布局。390 和 1920 另测计算样式及交互 |
| 页面层入口 | 本地 Chrome 逐项打开侧栏的 91 项文档，只有 `page-homepage` 含整页预览。验证 21 个组件定位、切换宽度后保留定位和旧地址跳转。 |
| 基础组件 | 通过。通用按钮通过独立编译、并排渲染和文档示例三种检查。另测八种场景、4px 与胶囊覆盖、44px 触控、端切换、字号和间距，以及分段栏、轮播、套餐单选、价格标签、链接与订阅表单 |
| 双端交互 | 通过。首屏切页、分段筛选、触摸滑动、末页吸附、箭头状态、卡片反馈、热点切换、单选与清单、购物袋增减、搜索、菜单、弹窗焦点、订阅校验、减弱动态效果及文档预览 |

用 `SCREENSHOTS=./output/v3 npm run test:v3` 可从当前构建重新截图。手机使用 Chrome 模拟触摸，截图使用 DPR 1 并减弱动态效果。尚未在真实手机和 Safari 上复测。

页面层保留了交接稿中重复的商品文案、参数和三档 $399 报价。独立套餐示例使用 $299 / $399 / $499 演示切换时的价格联动。价格及清单来自示例数据，业务方可为每档分别提供不同内容。购物袋只存在于本页内存中，账户与视频入口展示演示内容，订阅不发送邮箱。构建和测试均为本地执行，未更改原型、写入 Figma 或发布站点。
