import { pinyin } from 'pinyin-pro'
import fs from 'node:fs'
const [src, out] = process.argv.slice(2)
const read = (f) => JSON.parse(fs.readFileSync(`${src}/${f}`, 'utf8').replace(/^﻿/, ''))
const pad = (i) => String(i + 1).padStart(3, '0')
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim()

// 中国：zerosoul/chinese-colors (MIT)
const cn = []
for (const g of read('cn.json')) for (const c of g.colors)
  cn.push({ hex: c.hex.toUpperCase(), name: c.name, sub: pinyin(c.name, { toneType: 'none', type: 'array' }).join('').toUpperCase(), group: g.name, note: clean(c.intro) || undefined })

// 日本：Qotes/Colors (MIT)，色值引自《日本の伝統色》PIE BOOKS 2007
const jp = read('jp.json').colors.map((c) => ({ hex: c.hex.toUpperCase(), name: c.kanji, sub: c.name, cmyk: c.cmyk.match(/.{3}/g).map(Number) }))

// 欧美：Werner's Nomenclature of Colours (Syme, 1814/1821，公有领域)，色值取自 growdigital 的扫描采样
const west = read('werner.json').WernerColoursSyme.map((c) => ({
  hex: '#' + (/^[0-9a-f]{6}$/i.test(c['sampled colour value - hex']) ? c['sampled colour value - hex'] : c['sampled colour value - rgb'].split(',').map((x) => Number(x).toString(16).padStart(2, '0')).join('')).toUpperCase(), name: clean(c.Names), sub: clean(c.Category).toUpperCase(),
  note: [c.Animal, c.Vegetable, c.Mineral].map(clean).filter((x) => x && x !== '-').join(' · ') || undefined,
}))

// 韩国：五方色 / 五间色 / 传统色名，手工整理，色值为屏幕近似值
const K = (group, rows) => rows.map(([name, alt, sub, hex]) => ({ hex, name, sub, alt, group }))
const kr = [
  ...K('오방정색', [['적색','赤色','JEOKSAEK','#B82A2F'],['청색','靑色','CHEONGSAEK','#1F4E8C'],['황색','黃色','HWANGSAEK','#E3A62B'],['백색','白色','BAEKSAEK','#F4F1E8'],['흑색','黑色','HEUKSAEK','#1D1B1C']]),
  ...K('오방간색', [['홍색','紅色','HONGSAEK','#D9455B'],['벽색','碧色','BYEOKSAEK','#3F8FC4'],['녹색','綠色','NOKSAEK','#3F7D4E'],['유황색','硫黃色','YUHWANGSAEK','#C9B458'],['자색','紫色','JASAEK','#6B2C5E']]),
  ...K('적색계', [['주홍','朱紅','JUHONG','#D8432B'],['담홍','淡紅','DAMHONG','#EFA7A7'],['연지','臙脂','YEONJI','#A62642'],['장단','長丹','JANGDAN','#D9603B'],['석간주','石間硃','SEOKGANJU','#8C3B2B'],['육색','肉色','YUKSAEK','#E8B49A'],['훈색','纁色','HUNSAEK','#D98A7A'],['진홍','眞紅','JINHONG','#B01C3C'],['적토','赤土','JEOKTO','#9A4A34'],['대자','代赭','DAEJA','#8A4B3A'],['분홍','粉紅','BUNHONG','#F2B8C6'],['선홍','鮮紅','SEONHONG','#E03A4C']]),
  ...K('황색계', [['송화색','松花色','SONGHWASAEK','#EBD67A'],['치자색','梔子色','CHIJASAEK','#F0B429'],['지황색','芝黃色','JIHWANGSAEK','#D9A441'],['행황색','杏黃色','HAENGHWANGSAEK','#F2A65A'],['호박색','琥珀色','HOBAKSAEK','#C9822B'],['토황색','土黃色','TOHWANGSAEK','#B98A4A'],['자황색','雌黃色','JAHWANGSAEK','#F2C230'],['명황색','明黃色','MYEONGHWANGSAEK','#F5DC5B'],['담황색','淡黃色','DAMHWANGSAEK','#F3E3A6'],['적황색','赤黃色','JEOKHWANGSAEK','#E0832F']]),
  ...K('청록색계', [['두록','豆綠','DUROK','#A9B86B'],['유록','柳綠','YUROK','#8DB255'],['청록','靑綠','CHEONGNOK','#1F7A78'],['뇌록','磊綠','NOEROK','#4F8A72'],['양록','洋綠','YANGNOK','#2FA06B'],['하엽','荷葉','HAYEOP','#2F5A43'],['비색','翡色','BISAEK','#7FB7A4'],['옥색','玉色','OKSAEK','#A8D5C8'],['삼청','三靑','SAMCHEONG','#3B6FB5'],['군청','群靑','GUNCHEONG','#2A3F8F'],['남색','藍色','NAMSAEK','#22386B'],['감색','紺色','GAMSAEK','#1B2A4E'],['숙람','熟藍','SUNGNAM','#2C4A6E'],['천청','天靑','CHEONCHEONG','#7FB2DC'],['청현색','靑玄色','CHEONGHYEONSAEK','#1E2C3A'],['춘유록','春柳綠','CHUNYUROK','#C2D36A'],['명록','明綠','MYEONGNOK','#58B368'],['흑록','黑綠','HEUNGNOK','#23372B']]),
  ...K('자색계', [['담자','淡紫','DAMJA','#B796B8'],['다자','茶紫','DAJA','#5C3340'],['포도색','葡萄色','PODOSAEK','#4A2A5A'],['청자색','靑紫色','CHEONGJASAEK','#4B3F8A'],['홍람','紅藍','HONGNAM','#7A3B7A'],['자주','紫朱','JAJU','#8E2A55'],['보라','甫羅','BORA','#7C4FA0'],['회보라','灰甫羅','HOEBORA','#9A8FA8']]),
  ...K('무채색계', [['설백','雪白','SEOLBAEK','#FBFBF7'],['지백','紙白','JIBAEK','#EDE7D6'],['유백','乳白','YUBAEK','#F3EBD9'],['소색','素色','SOSAEK','#E6DCC3'],['회색','灰色','HOESAEK','#9C9C98'],['구색','鳩色','GUSAEK','#8B8A83'],['치색','緇色','CHISAEK','#3A3334'],['연지회','臙脂灰','YEONJIHOE','#7A5C63'],['설회','雪灰','SEOLHOE','#D4D6D2'],['석회','石灰','SEOKHOE','#B8B5AA'],['먹색','墨色','MEOKSAEK','#2B2A2A'],['현색','玄色','HYEONSAEK','#141214']]),
]
for (const [k, v] of Object.entries({ cn, jp, kr, west })) {
  const data = v.map((c, i) => ({ n: pad(i), ...c }))
  const bad = data.filter((c) => !/^#[0-9A-F]{6}$/.test(c.hex) || !c.name)
  if (bad.length) throw new Error(k + ' bad: ' + JSON.stringify(bad[0]))
  fs.writeFileSync(`${out}/${k}.json`, JSON.stringify(data, null, 0).replace(/},{/g, '},\n{') + '\n')
  console.log(k, data.length, JSON.stringify(data[3]))
}
