# COLORS

**English** · [简体中文](README.zh-CN.md)

Traditional colours of the world, in one place: the names, values and stories of colours from China, Japan, Korea and the West.

**Live site: https://colors.septem.me**

[![deploy](https://github.com/superfur/colors/actions/workflows/deploy.yml/badge.svg)](https://github.com/superfur/colors/actions/workflows/deploy.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Japanese traditional colours, viewed in English](docs/screenshot.jpg)

## What it is

Many sites catalogue the traditional colours of a single country. This one puts four collections side by side, with one interface and four languages, so you can browse across cultures.

| Collection | Colours | Path |
|---|---:|---|
| Chinese traditional colours | 161 | [`/en/cn`](https://colors.septem.me/en/cn) |
| Japanese traditional colours | 250 | [`/en/jp`](https://colors.septem.me/en/jp) |
| Korean traditional colours | 70 | [`/en/kr`](https://colors.septem.me/en/kr) |
| The West: Werner's Nomenclature of Colours (1821) | 110 | [`/en/west`](https://colors.septem.me/en/west) |

## Features

- **Four collections, four languages.** The interface is available in 中文, 日本語, 한국어 and English. Colour names always appear in their original script, with a translated name and description in your language.
- **The whole page becomes the colour.** Pick a colour and the background fades to it; text switches between light and dark to stay readable.
- **Values at a glance.** HEX (click to copy), RGB, and CMYK shown as dials.
- **Shareable.** The selected colour lives in the URL, for example [`/en/jp#101`](https://colors.septem.me/en/jp#101), and is kept when you switch language.
- **Desktop and mobile layouts.** Arrow keys step through the colours on desktop.
- **Fully static.** No server, no database, no tracking. Fonts are self-hosted.

## Development

Requires [Bun](https://bun.sh) and Node.js 24 (see `.nvmrc`).

```bash
bun install
bun run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `bun run dev` | Start the dev server |
| `bun run build` | Build the static site into `out/` |
| `bun run lint` | ESLint |
| `bun run typecheck` | Generate route types and run `tsc` |
| `bunx serve out` | Preview the built site |

Built with Next.js 16 (App Router, static export), React 19, TypeScript and Tailwind CSS 4.

## Project layout

```
src/
  app/[lang]/[set]/page.tsx   the one page: /<language>/<collection>
  app/(root)/                 "/" redirects by browser language
  components/Palette.tsx      the whole interface (client component)
  lib/i18n.ts                 languages, collection ids, interface strings
  lib/sets.ts                 collection metadata and data loading
  data/*.json                 the four collections, in their original language
  data/i18n/*.json            translated names and descriptions, keyed by number
deploy/                       deployment scripts and Nginx rules
```

## Data sources

| Collection | Source | Notes |
|---|---|---|
| China | [zerosoul/chinese-colors](https://github.com/zerosoul/chinese-colors) (MIT) | Pinyin generated with pinyin-pro |
| Japan | [Qotes/Colors](https://github.com/Qotes/Colors) (MIT) | Values cited from *The Traditional Colors of Japan*, PIE BOOKS, 2007 |
| Korea | Compiled by hand for this project | Obangsaek, ogansaek and traditional names. Values are screen approximations, not calibrated against a reference |
| The West | *Werner's Nomenclature of Colours* (Syme, 1821, public domain) | Values sampled from scans by [growdigital/werners-nomenclature-of-colours](https://github.com/growdigital/werners-nomenclature-of-colours), which carries no licence statement |

**About accuracy.** Traditional colours have no single authoritative value, and sources disagree. The translated names and descriptions in `src/data/i18n/` were machine translated and have not been reviewed entry by entry. Corrections are very welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Fixing a colour value, a translation or a description is the most useful contribution, and usually means editing one line of JSON. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deployment

The site is a static export, so any static host works: build and serve `out/`. How the live site is deployed (GitHub Actions, then a build on the server behind Nginx) is described in [deploy/README.md](deploy/README.md), in Chinese.

## Acknowledgements

The layout is inspired by [NIPPON COLORS](https://nipponcolors.com/). All code and assets here are original.

## License

Code is released under the [MIT License](LICENSE). Colour data comes from the sources listed above and remains subject to their terms.
