# colors

世界传统色整合站点：把中国、日本、韩国、欧美的传统色名与色值放在一处浏览。线上域名 `colors.septem.me`。
界面参照 nipponcolors.com 的布局思路（整屏底色随选中颜色变化、竖排色签、CMYK 圆环），代码和素材都是自己写的。

开源项目（MIT），仓库 `superfur/colors`。面向用户和贡献者的文档是中英双语：`README.md`（英文）与 `README.zh-CN.md`（中文）内容要保持一致，改一个时另一个同步改；`CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md` 和 `.github/` 下的模板是单文件双语。

## 技术栈

Next.js 16（App Router，`output: "export"` 纯静态导出）+ React 19 + TypeScript + Tailwind 4，包管理用 bun，Node 版本见 `.nvmrc`。
Next 16 和旧版本差别较大，写代码前先看 `AGENTS.md` 里指向的 `node_modules/next/dist/docs/`。

## 常用命令

- `bun run dev`　开发
- `bun run build`　构建，产物在 `out/`（全是静态文件）
- `bun run lint` / `bun run typecheck`　CI 里跑的检查
- `bunx serve out`　本地看构建产物

## 目录约定

- `src/app/[lang]/[set]/page.tsx`　唯一的页面，路径形如 `/zh/jp`；`[lang]` 是界面语言，`[set]` 是色卡
- `src/app/[lang]/layout.tsx`　根布局，加载字体；`dynamicParams = false`，未列出的路径 404
- `src/app/(root)/`　根路径 `/`：内联脚本按浏览器语言跳转，没开脚本时显示四个语言入口。静态站没有服务端，不能用 proxy / middleware
- `src/app/fonts.ts`　字体，全部来自 `@fontsource/*` 依赖并随站点托管
- `src/components/Palette.tsx`　整个界面的客户端组件；选中的颜色记在 URL hash（如 `#101`）
- `src/lib/i18n.ts`　语言、色卡 id、四种语言的界面文案
- `src/lib/sets.ts`　色卡元信息和数据入口；`src/lib/color.ts` 色值换算
- `src/data/*.json`　四套色卡数据（原文）
- `src/data/i18n/*.json`　按序号给出其他语言的译名和释义译文
- `deploy/`、`.github/workflows/deploy.yml`　部署，见 `deploy/README.md`
- `src/app/globals.css`　全部样式，手写 CSS；900px 以下切换为手机布局

## 约定

- 大标题和色签始终显示原文色名；界面语言不是色卡原文语言时，标题下多一行译名（`Color.local`），释义换成译文。新增语言改 `src/lib/i18n.ts` 并给每个 `src/data/i18n/*.json` 补该语言；新增色卡要同时改 `i18n.ts`、`sets.ts` 并加数据和翻译文件。
- **不要用 Google Fonts**（包括 `next/font/google`）：服务器和访客都在大陆，构建时也拉不到。字体走 `@fontsource/*`。
- 不要引入需要服务端运行时的功能（proxy、Route Handler、Server Action、`headers()` 等），站点必须能静态导出。
- CSS 类名不要和 Tailwind 工具类重名（`ring` 踩过坑，Tailwind 会给它生成样式）。
- 底色上的文字颜色由亮度自动决定（`Palette.tsx` 里的 `ink`），其余元素一律用 `currentColor` 加透明度，不要写死颜色。

## 部署

推送到 `main` → `.github/workflows/deploy.yml`：检查（lint、类型、构建）→ SSH 到服务器执行 `deploy/deploy.sh`：服务器自己拉代码、从 npmmirror 装依赖、本机构建，把 `out/` 放进 `/srv/colors/releases/<提交号>` 并切换 `current` 软链。Nginx（宝塔）直接读 `/srv/colors/current`，没有 Node 进程。和 septem-me 同一台服务器、同一套做法，细节见 `deploy/README.md`。

- `deploy` job 只在仓库变量 `DEPLOY_ENABLED=true` 时执行。
- 不要跨境传构建产物；依赖一律走 npmmirror。

## 数据来源

- `cn.json`　[zerosoul/chinese-colors](https://github.com/zerosoul/chinese-colors)（MIT），拼音用 pinyin-pro 生成
- `jp.json`　[Qotes/Colors](https://github.com/Qotes/Colors)（MIT），色值引自《日本の伝統色》PIE BOOKS 2007
- `west.json`　《Werner's Nomenclature of Colours》（公有领域），色值来自 [growdigital/werners-nomenclature-of-colours](https://github.com/growdigital/werners-nomenclature-of-colours) 的扫描采样，该仓库没有声明许可证
- `kr.json`　手工整理的五方色、五间色和传统色名，色值是屏幕近似值，没有对照权威色卡校准
- `i18n/*.json`　译名和释义译文是机器翻译，只做过格式校验，没有逐条人工核对；韩国色的释义也是这样写出来的

`scripts/build-data.mjs` 是生成这四个文件的脚本存档：`bun scripts/build-data.mjs <原始数据目录> src/data`，需要 `pinyin-pro`，原始数据要自己从上面的仓库下载。
