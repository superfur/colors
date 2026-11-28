import { htmlLang, type Locale, type SetId } from "./i18n";
import cn from "@/data/cn.json";
import jp from "@/data/jp.json";
import kr from "@/data/kr.json";
import west from "@/data/west.json";
import cnT from "@/data/i18n/cn.json";
import jpT from "@/data/i18n/jp.json";
import krT from "@/data/i18n/kr.json";
import westT from "@/data/i18n/west.json";

export type Color = {
  n: string; // 色卡内序号，也用作 URL hash
  hex: string;
  name: string; // 原文色名
  sub: string; // 拼音 / 罗马字 / 分类
  alt?: string; // 韩国色的汉字写法
  group?: string;
  note?: string; // 释义：有当前界面语言的译文就用译文，否则是原文
  noteLang?: string; // 释义实际所用语言的标签
  local?: string; // 当前界面语言下的译名；界面语言就是色卡原文语言时没有
  cmyk?: number[]; // 有印刷色值的色卡直接给出，否则由 RGB 换算
};

export type SetMeta = {
  id: SetId;
  lang: string; // 色名所用文字的语言标签，决定字体
  native: Locale; // 色卡原文对应的界面语言
  vertical: boolean; // 大标题是否竖排
  initial: string; // 默认选中的色名
};

export const setMeta: Record<SetId, SetMeta> = {
  cn: { id: "cn", native: "zh", lang: "zh-Hans", vertical: true, initial: "靛青" },
  jp: { id: "jp", native: "ja", lang: "ja", vertical: true, initial: "浅葱" },
  kr: { id: "kr", native: "ko", lang: "ko", vertical: true, initial: "옥색" },
  west: { id: "west", native: "en", lang: "en", vertical: false, initial: "Verditter Blue" },
};

const data: Record<SetId, Color[]> = { cn, jp, kr, west };

// src/data/i18n/<色卡>.json：按序号给出其他语言的译名和释义
type Translations = Record<
  string,
  { name?: Partial<Record<Locale, string>>; note?: Partial<Record<Locale, string>> }
>;
const translations: Record<SetId, Translations> = {
  cn: cnT,
  jp: jpT,
  kr: krT,
  west: westT,
};

export const getColors = (id: SetId, locale: Locale): Color[] => {
  const { native, lang } = setMeta[id];
  return data[id].map((c) => {
    const t = translations[id][c.n];
    const note = t?.note?.[locale];
    const local = locale === native ? undefined : t?.name?.[locale];
    return {
      ...c,
      local,
      // 中文、日文界面下译名本身就是汉字写法，不再重复显示原文的汉字
      alt: local && (locale === "zh" || locale === "ja") ? undefined : c.alt,
      note: note ?? c.note,
      noteLang: note ? htmlLang[locale] : lang,
    };
  });
};
