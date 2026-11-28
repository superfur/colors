# COLORS

[English](README.md) · **简体中文**

世界的传统色，一处看全：中国、日本、韩国与欧美传统色的名字、色值和由来。

**线上地址：https://colors.septem.me**

[![deploy](https://github.com/superfur/colors/actions/workflows/deploy.yml/badge.svg)](https://github.com/superfur/colors/actions/workflows/deploy.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![英文界面下的日本传统色](docs/screenshot.jpg)

## 这是什么

介绍某一个国家传统色的站点有很多。这个项目把四套色卡放在一起，用同一个界面、四种语言来看，方便跨文化对照。

| 色卡 | 颜色数 | 路径 |
|---|---:|---|
| 中国传统色 | 161 | [`/zh/cn`](https://colors.septem.me/zh/cn) |
| 日本传统色 | 250 | [`/zh/jp`](https://colors.septem.me/zh/jp) |
| 韩国传统色 | 70 | [`/zh/kr`](https://colors.septem.me/zh/kr) |
| 欧美：维尔纳色谱（1821） | 110 | [`/zh/west`](https://colors.septem.me/zh/west) |

## 功能

- **四套色卡，四种语言。** 界面有中文、日本語、한국어、English。色名始终显示原文，同时给出当前语言的译名和释义。
- **整页变成这个颜色。** 选中一个颜色，背景渐变过去；文字自动在深浅之间切换，保证看得清。
- **色值一目了然。** HEX（点击复制）、RGB，以及用圆环表示的 CMYK。
- **可以分享。** 选中的颜色记在地址里，例如 [`/zh/jp#101`](https://colors.septem.me/zh/jp#101)，切换语言时也会保留。
- **桌面和手机各有一套布局。** 桌面端可以用方向键逐个切换。
- **纯静态。** 没有后端、没有数据库、没有统计脚本，字体随站点自托管。

## 开发

需要 [Bun](https://bun.sh) 和 Node.js 24（见 `.nvmrc`）。

```bash
bun install
bun run dev
```

打开 http://localhost:3000 。

| 命令 | 作用 |
|---|---|
| `bun run dev` | 启动开发服务 |
| `bun run build` | 构建静态站到 `out/` |
| `bun run lint` | ESLint |
| `bun run typecheck` | 生成路由类型并运行 `tsc` |
| `bunx serve out` | 预览构建产物 |

技术栈：Next.js 16（App Router，静态导出）、React 19、TypeScript、Tailwind CSS 4。

## 目录结构

```
src/
  app/[lang]/[set]/page.tsx   唯一的页面：/<语言>/<色卡>
  app/(root)/                 根路径，按浏览器语言跳转
  components/Palette.tsx      整个界面（客户端组件）
  lib/i18n.ts                 语言、色卡 id、界面文案
  lib/sets.ts                 色卡元信息和数据入口
  data/*.json                 四套色卡的原文数据
  data/i18n/*.json            按序号给出的译名和释义译文
deploy/                       部署脚本和 Nginx 规则
```

## 数据来源

| 色卡 | 来源 | 说明 |
|---|---|---|
| 中国 | [zerosoul/chinese-colors](https://github.com/zerosoul/chinese-colors)（MIT） | 拼音用 pinyin-pro 生成 |
| 日本 | [Qotes/Colors](https://github.com/Qotes/Colors)（MIT） | 色值引自《日本の伝統色》，PIE BOOKS，2007 |
| 韩国 | 本项目手工整理 | 五方色、五间色与传统色名。色值是屏幕近似值，没有对照权威色卡校准 |
| 欧美 | 《Werner's Nomenclature of Colours》（Syme，1821，公有领域） | 色值来自 [growdigital/werners-nomenclature-of-colours](https://github.com/growdigital/werners-nomenclature-of-colours) 的扫描采样，该仓库没有声明许可证 |

**关于准确性。** 传统色没有唯一的权威色值，不同来源互有出入。`src/data/i18n/` 里的译名和释义是机器翻译的，没有逐条人工核对。非常欢迎纠错，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 参与贡献

修正一个色值、一条译名或释义是最有价值的贡献，通常只需要改一行 JSON。见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 部署

站点是静态导出的，任何静态托管都能用：构建后托管 `out/` 即可。线上站点的部署方式（GitHub Actions 触发，服务器本机构建，Nginx 托管）见 [deploy/README.md](deploy/README.md)。

## 致谢

界面布局参考了 [NIPPON COLORS](https://nipponcolors.com/)。本仓库的代码和素材均为原创。

## 许可证

代码以 [MIT 许可证](LICENSE) 发布。色彩数据来自上面列出的来源，仍受各自条款约束。
