export const hexToRgb = (hex: string): [number, number, number] => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

// 简单换算，不涉及色彩管理，只作参考
export const rgbToCmyk = ([r, g, b]: number[]): number[] => {
  const k = 1 - Math.max(r, g, b) / 255;
  if (k >= 1) return [0, 0, 0, 100];
  return [
    ...[r, g, b].map((v) => Math.round(((1 - v / 255 - k) / (1 - k)) * 100)),
    Math.round(k * 100),
  ];
};

// WCAG 相对亮度，用来决定底色上用深字还是浅字
export const luminance = ([r, g, b]: number[]): number => {
  const [R, G, B] = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
