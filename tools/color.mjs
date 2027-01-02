// Измеряет цвет: контраст (WCAG 2.2) и насыщенность (OKLCH). Без зависимостей.
//   node tools/color.mjs "#3E8E63" "#00A651"          измерить цвета
//   node tools/color.mjs --scale "#FF4600"            подобрать роли для светлой и темной темы
//   node tools/color.mjs --scale "#FF4600" --css      то же готовыми переменными CSS
import { pathToFileURL } from "node:url";

// Пороги. Объяснение - docs/18-color-system.md
export const LIMITS = {
  solid: { chroma: 0.15, share: 0.8 }, // заливка, значок, линия графика
  text: { chroma: 0.12, share: 0.8 }, // цветной текст
  soft: { chroma: 0.025, share: 0 }, // подложка под цветным текстом
};

export const rgb = (h) => {
  const m = /^#([0-9a-f]{6})$/i.exec(h ?? "");
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toLinear = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toByte = (c) => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));

export const contrast = (a, b) => {
  const lum = (h) => {
    const [r, g, b] = rgb(h).map(toLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

export const oklch = (h) => {
  const [r, g, b] = rgb(h).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    C: Math.hypot(A, B),
    H: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
};

const linearFrom = (L, C, H) => {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};
// Самая большая насыщенность, которую экран покажет при этой светлоте и этом тоне
export const maxChroma = (L, H) => {
  let lo = 0;
  let hi = 0.4;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (linearFrom(L, mid, H).every((v) => v >= -0.0005 && v <= 1.0005)) lo = mid;
    else hi = mid;
  }
  return lo;
};
export const hexFrom = (L, C, H) =>
  "#" +
  linearFrom(L, Math.min(C, maxChroma(L, H)), H)
    .map((v) => toByte(Math.min(1, Math.max(0, v))).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();

// Тусклый ли цвет в своей роли. null - в порядке, иначе причина
export const dull = (hex, role) => {
  const { L, C, H } = oklch(hex);
  const share = C / maxChroma(L, H);
  const lim = LIMITS[role];
  // Сотые, а не тысячные: 0,149 и 0,151 глаз не различает
  if (Math.round(C * 1000) < Math.round(lim.chroma * 1000)) return `насыщенность ${C.toFixed(3)}, нужно от ${lim.chroma}`;
  if (share < lim.share - 0.005) return `${Math.round(share * 100)}% от возможного, нужно от ${lim.share * 100}%`;
  return null;
};

// Роли одного цвета для двух тем: тон постоянный, светлоту подбираем под контраст, насыщенность наибольшая
export const scale = (hex, { light = "#FFFFFF", dark = "#161514" } = {}) => {
  const { H } = oklch(hex);
  const find = (bg, min, from, to, k = 1) => {
    for (let i = 0; i <= 400; i++) {
      const L = from + ((to - from) * i) / 400;
      const c = hexFrom(L, maxChroma(L, H) * k, H);
      if (contrast(c, bg) >= min) return c;
    }
    return null;
  };
  const softLight = hexFrom(0.95, 0.045, H);
  const softDark = hexFrom(0.3, 0.07, H);
  return {
    light: { solid: hex.toUpperCase(), mark: contrast(hex, light) >= 3 ? hex.toUpperCase() : find(light, 3, 0.9, 0.2), text: find(softLight, 4.5, 0.9, 0.2), soft: softLight },
    dark: { solid: hex.toUpperCase(), mark: contrast(hex, dark) >= 3 ? hex.toUpperCase() : find(dark, 3, 0.3, 0.95), text: find(softDark, 5.5, 0.4, 0.95), soft: softDark },
  };
};

const main = (args) => {
  const colors = args.filter((a) => rgb(a));
  if (!colors.length) {
    console.log('Пример: node tools/color.mjs "#FF4600"   или   node tools/color.mjs --scale "#FF4600"');
    return 1;
  }
  for (const hex of colors) {
    if (args.includes("--scale")) {
      const s = scale(hex);
      for (const [theme, roles] of Object.entries(s)) {
        if (args.includes("--css")) console.log(`[data-theme="${theme}"] {`);
        for (const [k, v] of Object.entries(roles)) console.log(args.includes("--css") ? `  --tone-${k}: ${v};` : `${theme.padEnd(5)} ${k.padEnd(5)} ${v}`);
        if (args.includes("--css")) console.log("}");
      }
      const on = contrast("#FFFFFF", hex) >= 4.5 ? "белый" : contrast("#FFFFFF", hex) >= 3 ? "белый, только полужирный от 14 px" : "темный";
      console.log(`${args.includes("--css") ? "/* " : ""}Текст на заливке ${hex}: ${on}${args.includes("--css") ? " */" : ""}`);
      continue;
    }
    const { L, C, H } = oklch(hex);
    console.log(
      `${hex}  светлота ${L.toFixed(2)}  насыщенность ${C.toFixed(3)} (${Math.round((C / maxChroma(L, H)) * 100)}% от возможного)  тон ${Math.round(H)}` +
        `  к белому ${contrast(hex, "#FFFFFF").toFixed(2)}  к #161514 ${contrast(hex, "#161514").toFixed(2)}`,
    );
    for (const [role, name] of [["solid", "заливка"], ["text", "текст"]]) console.log(`   ${name}: ${dull(hex, role) ?? "в порядке"}`);
  }
  return 0;
};
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
