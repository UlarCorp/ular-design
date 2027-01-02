// Ular: токены для React Native и TypeScript. Собрано из tokens.json командой npm run build, руками не править.
export const brand = {
  "orange": "#FF4600",
  "graphite": "#333130",
  "beige": "#F1F0EA",
  "white": "#FFFFFF",
  "yellow": "#FFCE64"
} as const;

export const lightColors = {
  "bg": "#FFFFFF",
  "surface": "#F1F0EA",
  "surface-subtle": "#F7F6F2",
  "surface-strong": "#E7E5DC",
  "card": "#FFFFFF",
  "card-dark": "#333130",
  "text": "#333130",
  "text-soft": "#4F4C47",
  "text-muted": "#6B675F",
  "text-subtle": "#8E8A82",
  "text-on-accent": "#FFFFFF",
  "border": "#E2DFD6",
  "divider": "#ECEAE3",
  "border-strong": "#CFCBC1",
  "accent": "#FF4600",
  "accent-pressed": "#E63F00",
  "accent-light": "#FF8A5C",
  "accent-soft": "#FFE9DF",
  "accent-border": "#FFD2BF",
  "accent-text": "#C73800",
  "accent-text-strong": "#B33100",
  "track": "#DCD9CF",
  "error": "#DC2626",
  "error-soft": "#FEE2E2",
  "done": "#00A651",
  "done-soft": "#D6F9E3",
  "done-text": "#007A3D",
  "overlay": "rgba(51, 49, 48, 0.45)",
  "scroll": "rgba(51, 49, 48, 0.22)",
  "scroll-hover": "rgba(51, 49, 48, 0.45)"
} as const;

export const darkColors = {
  "bg": "#161514",
  "surface": "#242322",
  "surface-subtle": "#1C1B1A",
  "surface-strong": "#333130",
  "card": "#242322",
  "card-dark": "#333130",
  "text": "#F1F0EA",
  "text-soft": "#D9D6CF",
  "text-muted": "#ABA79F",
  "text-subtle": "#8A867E",
  "text-on-accent": "#FFFFFF",
  "border": "#363431",
  "divider": "#2A2826",
  "border-strong": "#55524D",
  "accent": "#FF4600",
  "accent-pressed": "#E63F00",
  "accent-light": "#FF8A5C",
  "accent-soft": "#4A2A1C",
  "accent-border": "#6B3A22",
  "accent-text": "#FF7A4D",
  "accent-text-strong": "#FF7A4D",
  "track": "#45423F",
  "error": "#FF5A52",
  "error-soft": "#422B2B",
  "done": "#1FD37A",
  "done-soft": "#0B4027",
  "done-text": "#4DE394",
  "overlay": "rgba(0, 0, 0, 0.6)",
  "scroll": "rgba(255, 255, 255, 0.18)",
  "scroll-hover": "rgba(255, 255, 255, 0.38)"
} as const;

export const radius = { xs: 2, control: 8, block: 12, window: 16 } as const;
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32, 7: 48 } as const;
export const size = { control: 40, controlSmall: 32, touch: 44, controlLarge: 48, statusBadgeWidth: 128, statusBadgeHeight: 26 } as const;

// Кривая - четыре числа для Easing.bezier, длительности в миллисекундах
export const motion = {
  "ease": [
    0.22,
    1,
    0.36,
    1
  ],
  "fast": 160,
  "in": 240,
  "out": 180,
  "theme": 600
} as const;

// Правила - docs/13-behavior.md
export const behavior = {
  "pinLength": 4,
  "pinAttempts": 5,
  "passwordMin": 6,
  "passwordMax": 70,
  "iinLength": 12,
  "biometricOfferPauseDays": 30,
  "offlineSessionHours": 48,
  "requestTimeoutMs": 30000,
  "uploadTimeoutMs": 90000,
  "readRetries": 2,
  "loaderDelayMs": 200,
  "loaderMinMs": 400,
  "undoMs": 5000,
  "photosPerRecord": 10,
  "sheetCloseRatio": 0.3
} as const;
