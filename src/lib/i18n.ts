// 界面语言与文案。色名本身保持原文，不翻译。
export const locales = ["zh", "ja", "ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

export const setIds = ["cn", "jp", "kr", "west"] as const;
export type SetId = (typeof setIds)[number];
export const isSetId = (v: string): v is SetId =>
  (setIds as readonly string[]).includes(v);

// 每种语言默认打开的色卡
export const defaultSet: Record<Locale, SetId> = {
  zh: "cn",
  ja: "jp",
  ko: "kr",
  en: "west",
};

// <html lang> 用的 BCP 47 标签
export const htmlLang: Record<Locale, string> = {
  zh: "zh-Hans",
  ja: "ja",
  ko: "ko",
  en: "en",
};

// 语言切换器上显示的名字（各语言自称）
export const localeLabel: Record<Locale, string> = {
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
  en: "EN",
};

export type Dict = {
  title: string;
  tagline: string;
  description: string;
  sets: Record<SetId, { short: string; name: string; source: string }>;
  count: (n: number) => string;
  copy: string;
  copied: string;
  language: string;
  palette: string;
  approx: string;
};

export const dicts: Record<Locale, Dict> = {
  zh: {
    title: "COLORS",
    tagline: "世界的传统色",
    description: "中国、日本、韩国与欧美的传统色名与色值，一处看全。",
    sets: {
      cn: { short: "中", name: "中国传统色", source: "色值整理自开源项目 chinese-colors" },
      jp: { short: "日", name: "日本传统色", source: "色值引自《日本の伝統色》，PIE BOOKS，2007" },
      kr: { short: "韩", name: "韩国传统色", source: "五方色、五间色与传统色名，色值为屏幕近似" },
      west: { short: "欧", name: "欧美 · 维尔纳色谱", source: "《Werner's Nomenclature of Colours》，1821，色值取自扫描采样" },
    },
    count: (n) => `共 ${n} 色`,
    copy: "点击复制",
    copied: "已复制",
    language: "语言",
    palette: "色卡",
    approx: "CMYK 由 RGB 换算，仅供参考",
  },
  ja: {
    title: "COLORS",
    tagline: "世界の伝統色",
    description: "中国・日本・韓国・欧米の伝統色の名前と色値をひとつに。",
    sets: {
      cn: { short: "中", name: "中国の伝統色", source: "色値はオープンソース chinese-colors より" },
      jp: { short: "日", name: "日本の伝統色", source: "色値は『日本の伝統色』PIE BOOKS、2007 より" },
      kr: { short: "韓", name: "韓国の伝統色", source: "五方色・五間色と伝統色名。色値は画面上の近似" },
      west: { short: "欧", name: "欧米 · ウェルナーの色名帖", source: "『Werner's Nomenclature of Colours』1821。色値はスキャンからの採取" },
    },
    count: (n) => `全 ${n} 色`,
    copy: "クリックでコピー",
    copied: "コピーしました",
    language: "言語",
    palette: "色見本",
    approx: "CMYK は RGB からの換算値です",
  },
  ko: {
    title: "COLORS",
    tagline: "세계의 전통색",
    description: "중국, 일본, 한국, 서양의 전통색 이름과 색값을 한곳에.",
    sets: {
      cn: { short: "중", name: "중국 전통색", source: "색값은 오픈소스 chinese-colors에서 정리" },
      jp: { short: "일", name: "일본 전통색", source: "색값은 『日本の伝統色』 PIE BOOKS, 2007에서 인용" },
      kr: { short: "한", name: "한국 전통색", source: "오방색, 오간색과 전통 색이름. 색값은 화면용 근사치" },
      west: { short: "서", name: "서양 · 베르너 색채 명명법", source: "『Werner's Nomenclature of Colours』 1821. 색값은 스캔본에서 추출" },
    },
    count: (n) => `총 ${n}색`,
    copy: "눌러서 복사",
    copied: "복사됨",
    language: "언어",
    palette: "색상표",
    approx: "CMYK는 RGB에서 환산한 값입니다",
  },
  en: {
    title: "COLORS",
    tagline: "Traditional colours of the world",
    description:
      "Traditional colour names and values from China, Japan, Korea and the West, in one place.",
    sets: {
      cn: { short: "CN", name: "Chinese traditional colours", source: "Values compiled from the open-source chinese-colors project" },
      jp: { short: "JP", name: "Japanese traditional colours", source: "Values cited from The Traditional Colors of Japan, PIE BOOKS, 2007" },
      kr: { short: "KR", name: "Korean traditional colours", source: "Obangsaek, ogansaek and traditional names. Values are screen approximations" },
      west: { short: "EU", name: "The West · Werner's Nomenclature", source: "Werner's Nomenclature of Colours, 1821. Values sampled from scans" },
    },
    count: (n) => `${n} colours`,
    copy: "Click to copy",
    copied: "Copied",
    language: "Language",
    palette: "Palette",
    approx: "CMYK is converted from RGB, for reference only",
  },
};
