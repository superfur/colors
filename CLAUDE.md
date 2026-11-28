# colors

世界传统色整合站点：把中国、日本、韩国、欧美的传统色名与色值放在一处浏览。线上域名 `colors.septem.me`。
界面参照 nipponcolors.com 的布局思路（整屏底色随选中颜色变化、竖排色签、CMYK 圆环），代码和素材都是自己写的。

## 技术栈

Next.js 16（App Router）+ React 19 + TypeScript + Tailwind 4，包管理用 bun。
Next 16 和旧版本差别较大，写代码前先看 `AGENTS.md` 里指向的 `node_modules/next/dist/docs/`。

## 常用命令

- `bun run dev`　开发
- `bun run build`　构建（全部页面在构建期静态生成）
- `bun run lint`　ESLint
- `bunx tsc --noEmit`　类型检查（需要先跑过一次 dev 或 build 生成路由类型）

## 目录约定

- `src/app/[lang]/[set]/page.tsx`　唯一的页面，路径形如 `/zh/jp`；`[lang]` 是界面语言，`[set]` 是色卡
- `src/app/[lang]/layout.tsx`　根布局，加载字体；`dynamicParams = false`，未列出的路径 404
- `src/proxy.ts`　访问 `/` 时按浏览器语言跳转（Next 16 里 middleware 改名为 proxy）
- `src/components/Palette.tsx`　整个界面的客户端组件；选中的颜色记在 URL hash（如 `#101`）
- `src/lib/i18n.ts`　语言、色卡 id、四种语言的界面文案
- `src/lib/sets.ts`　色卡元信息和数据入口；`src/lib/color.ts` 色值换算
- `src/data/*.json`　四套色卡数据
- `src/app/globals.css`　全部样式，手写 CSS；900px 以下切换为手机布局

## 约定

- 色名保持原文不翻译，只翻译界面文案；新增语言改 `src/lib/i18n.ts`，新增色卡要同时改 `i18n.ts`、`sets.ts` 并加数据文件。
- CSS 类名不要和 Tailwind 工具类重名（`ring` 踩过坑，Tailwind 会给它生成样式）。
- 底色上的文字颜色由亮度自动决定（`Palette.tsx` 里的 `ink`），其余元素一律用 `currentColor` 加透明度，不要写死颜色。

## 数据来源

- `cn.json`　[zerosoul/chinese-colors](https://github.com/zerosoul/chinese-colors)（MIT），拼音用 pinyin-pro 生成
- `jp.json`　[Qotes/Colors](https://github.com/Qotes/Colors)（MIT），色值引自《日本の伝統色》PIE BOOKS 2007
- `west.json`　《Werner's Nomenclature of Colours》（公有领域），色值来自 [growdigital/werners-nomenclature-of-colours](https://github.com/growdigital/werners-nomenclature-of-colours) 的扫描采样，该仓库没有声明许可证
- `kr.json`　手工整理的五方色、五间色和传统色名，色值是屏幕近似值，没有对照权威色卡校准

`scripts/build-data.mjs` 是生成这四个文件的脚本存档：`bun scripts/build-data.mjs <原始数据目录> src/data`，需要 `pinyin-pro`，原始数据要自己从上面的仓库下载。
