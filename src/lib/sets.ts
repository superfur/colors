import type { SetId } from "./i18n";
import cn from "@/data/cn.json";
import jp from "@/data/jp.json";
import kr from "@/data/kr.json";
import west from "@/data/west.json";

export type Color = {
  n: string; // 色卡内序号，也用作 URL hash
  hex: string;
  name: string; // 原文色名
  sub: string; // 拼音 / 罗马字 / 分类
  alt?: string; // 韩国色的汉字写法
  group?: string;
  note?: string; // 原文释义
  cmyk?: number[]; // 有印刷色值的色卡直接给出，否则由 RGB 换算
};

export type SetMeta = {
  id: SetId;
  lang: string; // 色名所用文字的语言标签，决定字体
  vertical: boolean; // 大标题是否竖排
  initial: string; // 默认选中的色名
};

export const setMeta: Record<SetId, SetMeta> = {
  cn: { id: "cn", lang: "zh-Hans", vertical: true, initial: "靛青" },
  jp: { id: "jp", lang: "ja", vertical: true, initial: "浅葱" },
  kr: { id: "kr", lang: "ko", vertical: true, initial: "옥색" },
  west: { id: "west", lang: "en", vertical: false, initial: "Verditter Blue" },
};

const data: Record<SetId, Color[]> = { cn, jp, kr, west };

export const getColors = (id: SetId): Color[] => data[id];
