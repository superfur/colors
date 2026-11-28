# Contributing · 参与贡献

**English** · [中文](#中文)

Thank you for helping. The most valuable contributions are corrections to the data: a colour value that is off, a translation that reads wrong, a description that is inaccurate.

## Correcting data

Every colour has a three-digit number within its collection (the `n` field, also shown on the site and in the URL, such as `#101`).

| To change | Edit |
|---|---|
| A colour's value, original name or original description | `src/data/<collection>.json` |
| A translated name or description | `src/data/i18n/<collection>.json`, under the colour's number |

Collections are `cn`, `jp`, `kr` and `west`. A translation entry looks like this:

```json
"101": { "name": { "zh": "黄橡", "ko": "황상색", "en": "Yellow Acorn" } }
```

Guidelines:

- **Say where it comes from.** For a changed colour value or a factual claim in a description, name the source (a book, a standard, a museum page) in the pull request.
- **Do not copy copyrighted text.** Descriptions must be written in your own words.
- **Keep translated names short.** English names use Title Case and at most four words, and must be unique within a collection.
- **One language at a time is fine.** You do not need to update all four.

If you are not comfortable editing JSON, open a "Data correction" issue instead and we will make the change.

## Code changes

```bash
bun install
bun run dev
```

Before opening a pull request, make sure these pass. CI runs the same checks:

```bash
bun run lint
bun run typecheck
bun run build
```

Things to know:

- The site must remain a **static export**. Do not add anything that needs a server at runtime (proxy/middleware, route handlers, server actions, `headers()`).
- **Do not use Google Fonts**, including `next/font/google`. The server and many visitors are in mainland China. Fonts come from `@fontsource/*` packages.
- Next.js 16 differs from earlier versions. Check the docs bundled in `node_modules/next/dist/docs/` before relying on what you remember.
- Styles are plain CSS in `src/app/globals.css`. Do not give a class the same name as a Tailwind utility (`ring`, `hidden`, `flex`), or Tailwind will generate styles for it.
- For UI changes, check both desktop and a phone-sized viewport, on a light colour and a dark colour, and attach screenshots.

`CLAUDE.md` has more detail on the layout of the code (in Chinese).

## Adding a collection or a language

These are bigger changes. Please open an issue first so we can agree on the source and scope.

- **A collection** needs a data file, a translation file, and entries in `src/lib/i18n.ts` and `src/lib/sets.ts`. The source must be clearly licensed or in the public domain.
- **A language** needs interface strings in `src/lib/i18n.ts` and translations for all four collections.

## Commits and pull requests

- Keep each pull request to one topic.
- Commit messages follow `type: summary`, for example `fix: correct the value of 浅葱`. Chinese or English are both fine.
- By contributing you agree that your contribution is released under the [MIT License](LICENSE).

---

## 中文

感谢你的帮助。最有价值的贡献是纠正数据：色值偏了、译名读着不对、释义有误。

### 纠正数据

每个颜色在所属色卡里有一个三位数序号（`n` 字段，站点上和地址里都能看到，例如 `#101`）。

| 想改的内容 | 要改的文件 |
|---|---|
| 色值、原文色名、原文释义 | `src/data/<色卡>.json` |
| 译名、释义译文 | `src/data/i18n/<色卡>.json`，按序号找到对应条目 |

色卡有 `cn`、`jp`、`kr`、`west` 四个。翻译条目的格式：

```json
"101": { "name": { "zh": "黄橡", "ko": "황상색", "en": "Yellow Acorn" } }
```

约定：

- **说明出处。** 改色值，或在释义里写了事实性的内容，请在 PR 里写明来源（书、标准、博物馆页面等）。
- **不要照搬有版权的文字。** 释义请用自己的话写。
- **译名要短。** 英文译名用 Title Case，不超过四个词，在同一套色卡里不能重复。
- **只改一种语言也可以**，不必四种都补。

不方便改 JSON 的话，开一个「数据纠错」issue，我们来改。

### 改代码

```bash
bun install
bun run dev
```

提 PR 之前请确认下面三项通过，CI 跑的也是这些：

```bash
bun run lint
bun run typecheck
bun run build
```

需要知道的：

- 站点必须保持**静态导出**。不要引入运行时需要服务端的功能（proxy / middleware、Route Handler、Server Action、`headers()`）。
- **不要用 Google Fonts**，包括 `next/font/google`。服务器和很多访客在中国大陆。字体来自 `@fontsource/*` 依赖。
- Next.js 16 和旧版本差别较大，动手前先看 `node_modules/next/dist/docs/` 里随包附带的文档。
- 样式是 `src/app/globals.css` 里的普通 CSS。类名不要和 Tailwind 工具类重名（如 `ring`、`hidden`、`flex`），否则 Tailwind 会给它生成样式。
- 改界面时，请在桌面和手机宽度下、浅色和深色的颜色上各看一遍，并附上截图。

代码结构的更多说明见 `CLAUDE.md`。

### 新增色卡或语言

这类改动比较大，请先开 issue 讨论来源和范围。

- **新增色卡**需要数据文件、翻译文件，并在 `src/lib/i18n.ts` 和 `src/lib/sets.ts` 里登记。数据来源必须有明确的许可证或属于公有领域。
- **新增语言**需要在 `src/lib/i18n.ts` 里补界面文案，并为四套色卡都补上翻译。

### 提交与 PR

- 一个 PR 只做一件事。
- 提交信息用 `类型: 概述` 的格式，例如 `fix: 修正浅葱的色值`，中英文都可以。
- 提交贡献即表示你同意以 [MIT 许可证](LICENSE) 发布这些内容。
