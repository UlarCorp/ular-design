// Собирает tokens/tokens.css и tokens/tokens.ts из tokens/tokens.json и проверяет контраст текста.
// Запуск: node tools/build-tokens.mjs  (или npm run build). Без зависимостей.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens", "tokens.json"), "utf8"));

const flat = (group, prefix) =>
  Object.entries(group)
    .filter(([k]) => !k.startsWith("$"))
    .map(([k, v]) => `  --${prefix}${k}: ${v.value};${v.note ? ` /* ${v.note} */` : ""}`)
    .join("\n");

const shared = [
  flat(t.brand, "ular-"),
  flat(t.font, "font-"),
  flat(t["font-size"], "fs-"),
  flat(t["font-weight"], "fw-"),
  flat(t.space, "sp-"),
  flat(t.gutter, "gutter-"),
  flat(t.radius, "r-"),
  flat(t.size, "size-"),
  flat(t.motion, "motion-"),
].join("\n");

const css = `/* Ular: токены. Файл собран из tokens.json командой npm run build, руками не править. */
:root {
${shared}
}

:root,
[data-theme="light"] {
  color-scheme: light;
${flat(t.color.light, "")}
}

[data-theme="dark"] {
  color-scheme: dark;
${flat(t.color.dark, "")}
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-fast: 0ms;
    --motion-duration-in: 0ms;
    --motion-duration-out: 0ms;
    --motion-duration-theme: 0ms;
  }
}
`;
writeFileSync(join(root, "tokens", "tokens.css"), css);

const values = (g) => Object.fromEntries(Object.entries(g).filter(([k]) => !k.startsWith("$")).map(([k, v]) => [k, v.value]));
const m = values(t.motion);
const motion = {
  ease: m.ease.match(/[\d.]+/g).map(Number),
  ...Object.fromEntries(Object.entries(m).filter(([k]) => k.startsWith("duration-")).map(([k, v]) => [k.slice(9), parseInt(v, 10)])),
};
const ts = `// Ular: токены для React Native и TypeScript. Собрано из tokens.json командой npm run build, руками не править.
export const brand = ${JSON.stringify(values(t.brand), null, 2)} as const;

export const lightColors = ${JSON.stringify(values(t.color.light), null, 2)} as const;

export const darkColors = ${JSON.stringify(values(t.color.dark), null, 2)} as const;

export const radius = { xs: 2, control: 8, block: 12, window: 16 } as const;
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32, 7: 48 } as const;
export const size = { control: 40, controlSmall: 32, touch: 44, controlLarge: 48, statusBadgeWidth: 128, statusBadgeHeight: 26 } as const;

// Кривая - четыре числа для Easing.bezier, длительности в миллисекундах
export const motion = ${JSON.stringify(motion, null, 2)} as const;

// Правила - docs/13-behavior.md
export const behavior = ${JSON.stringify(values(t.behavior), null, 2)} as const;
`;
writeFileSync(join(root, "tokens", "tokens.ts"), ts);

// Контраст: текст на своем фоне не ниже 4,5:1 (WCAG AA)
const hex = (h) => {
  const m = /^#([0-9a-f]{6})$/i.exec(h);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(hex(a)), lum(hex(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const pairs = [
  ["text", "bg"], ["text", "surface"], ["text-soft", "bg"], ["text-muted", "bg"], ["text-muted", "surface"],
  ["accent-text", "bg"], ["accent-text-strong", "accent-soft"], ["text-on-accent", "accent"], ["text-on-accent", "card-dark"],
  ["done-text", "done-soft"], ["done-text", "card"],
];
let failed = 0;
for (const theme of ["light", "dark"]) {
  const c = values(t.color[theme]);
  for (const [fg, bg] of pairs) {
    if (!hex(c[fg]) || !hex(c[bg])) continue;
    const r = ratio(c[fg], c[bg]);
    // белый на #FF4600 дает 3,5:1: допустимо только для крупного текста и кнопок от 14px полужирным (AA Large)
    const min = fg === "text-on-accent" && bg === "accent" ? 3 : 4.5;
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? "ок " : "НЕТ"} ${theme.padEnd(5)} ${fg} на ${bg}: ${r.toFixed(2)} (нужно ${min})`);
  }
}
console.log(failed ? `\nКонтраст ниже нормы: ${failed}` : "\nСобрано: tokens/tokens.css, tokens/tokens.ts. Контраст в норме.");
process.exit(failed ? 1 : 0);
