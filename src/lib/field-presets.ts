export const NEON_IDS = ["cian", "magenta", "lima", "violeta", "ambar", "ciclo"] as const;
export const SOFT_IDS = ["hielo", "brasa", "musgo", "espectro", "tinta"] as const;
export const PALETTE_IDS = [...NEON_IDS, ...SOFT_IDS] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];
export type ColorId = PaletteId | "custom";

export const EFFECT_IDS = ["filamento", "pulso", "chispa", "eco", "puntos"] as const;
export type EffectId = (typeof EFFECT_IDS)[number];

export const EFFECTS: Record<EffectId, { name: string }> = {
  filamento: { name: "Filamento" },
  pulso: { name: "Pulso" },
  chispa: { name: "Chispa" },
  eco: { name: "Eco" },
  puntos: { name: "Puntos" },
};

export const BACKGROUND_IDS = ["vacio", "grafito", "pizarra", "niebla", "papel"] as const;
export type BackgroundId = (typeof BACKGROUND_IDS)[number];

export type Palette = {
  id: PaletteId;
  name: string;
  h0: number;
  h1: number;
  wrap: boolean;
  s: number;
  l: number;
  lDark: number;
  pip: string;
};

export const PALETTES: Record<PaletteId, Palette> = {
  cian: { id: "cian", name: "Cian", h0: 168, h1: 198, wrap: false, s: 100, l: 64, lDark: 34, pip: "#3ef0ff" },
  magenta: { id: "magenta", name: "Magenta", h0: 304, h1: 336, wrap: false, s: 100, l: 64, lDark: 36, pip: "#ff3dce" },
  lima: { id: "lima", name: "Lima", h0: 78, h1: 108, wrap: false, s: 100, l: 60, lDark: 32, pip: "#c6ff3a" },
  violeta: { id: "violeta", name: "Violeta", h0: 258, h1: 292, wrap: false, s: 100, l: 66, lDark: 38, pip: "#b06bff" },
  ambar: { id: "ambar", name: "Ámbar", h0: 24, h1: 52, wrap: false, s: 100, l: 60, lDark: 34, pip: "#ffb020" },
  ciclo: { id: "ciclo", name: "Ciclo", h0: 0, h1: 336, wrap: false, s: 100, l: 64, lDark: 36, pip: "#3ef0ff" },
  hielo: { id: "hielo", name: "Hielo", h0: 186, h1: 226, wrap: false, s: 58, l: 72, lDark: 32, pip: "#9fd4e4" },
  brasa: { id: "brasa", name: "Brasa", h0: 352, h1: 28, wrap: true, s: 74, l: 64, lDark: 34, pip: "#e36a45" },
  musgo: { id: "musgo", name: "Musgo", h0: 136, h1: 176, wrap: false, s: 42, l: 62, lDark: 28, pip: "#7dae86" },
  espectro: { id: "espectro", name: "Espectro", h0: 0, h1: 336, wrap: false, s: 68, l: 64, lDark: 32, pip: "#d7b4ff" },
  tinta: { id: "tinta", name: "Tinta", h0: 214, h1: 248, wrap: false, s: 12, l: 84, lDark: 22, pip: "#c5c8ce" },
};

export type BackgroundPreset = {
  id: BackgroundId;
  name: string;
  color: string;
  light: boolean;
};

export const BACKGROUNDS: Record<BackgroundId, BackgroundPreset> = {
  vacio: { id: "vacio", name: "Vacío", color: "#07080a", light: false },
  grafito: { id: "grafito", name: "Grafito", color: "#14171c", light: false },
  pizarra: { id: "pizarra", name: "Pizarra", color: "#1a2330", light: false },
  niebla: { id: "niebla", name: "Niebla", color: "#d5dde4", light: true },
  papel: { id: "papel", name: "Papel", color: "#f3efe6", light: true },
};

export type FieldSettings = {
  count: number;
  force: number;
  swirl: number;
  trail: number;
  palette: ColorId;
  shift: number;
  effect: EffectId;
  customInk: string | null;
  background: BackgroundId | "custom";
  customBackground: string | null;
};

export const DEFAULT_SETTINGS: FieldSettings = {
  count: 1600,
  force: 1.2,
  swirl: 1,
  trail: 0.68,
  palette: "cian",
  shift: 0.42,
  effect: "filamento",
  customInk: "#3ef0ff",
  background: "vacio",
  customBackground: null,
};

export const COUNT_MIN = 80;
export const COUNT_MAX = 4200;
export const FORCE_MIN = 0.15;
export const FORCE_MAX = 2.6;
export const SWIRL_MIN = 0;
export const SWIRL_MAX = 1.8;

const HEX = /^#[0-9a-fA-F]{6}$/;

export function isHex(value: unknown): value is string {
  return typeof value === "string" && HEX.test(value);
}

function clampNum(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function isPalette(value: unknown): value is ColorId {
  return value === "custom" || (typeof value === "string" && (PALETTE_IDS as readonly string[]).includes(value));
}

function isEffect(value: unknown): value is EffectId {
  return typeof value === "string" && (EFFECT_IDS as readonly string[]).includes(value);
}

function isBackground(value: unknown): value is BackgroundId | "custom" {
  return value === "custom" || (typeof value === "string" && (BACKGROUND_IDS as readonly string[]).includes(value));
}

export function sanitizeSettings(input: unknown): FieldSettings {
  if (!input || typeof input !== "object") return DEFAULT_SETTINGS;
  const o = input as Record<string, unknown>;
  return {
    count: Math.round(clampNum(o.count, COUNT_MIN, COUNT_MAX, DEFAULT_SETTINGS.count)),
    force: clampNum(o.force, FORCE_MIN, FORCE_MAX, DEFAULT_SETTINGS.force),
    swirl: clampNum(o.swirl, SWIRL_MIN, SWIRL_MAX, DEFAULT_SETTINGS.swirl),
    trail: clampNum(o.trail, 0, 1, DEFAULT_SETTINGS.trail),
    palette: isPalette(o.palette) ? o.palette : DEFAULT_SETTINGS.palette,
    shift: clampNum(o.shift, 0, 1, DEFAULT_SETTINGS.shift),
    effect: isEffect(o.effect) ? o.effect : DEFAULT_SETTINGS.effect,
    customInk: isHex(o.customInk) ? o.customInk.toLowerCase() : DEFAULT_SETTINGS.customInk,
    background: isBackground(o.background) ? o.background : DEFAULT_SETTINGS.background,
    customBackground: isHex(o.customBackground) ? o.customBackground.toLowerCase() : null,
  };
}

export type ResolvedField = {
  count: number;
  force: number;
  swirl: number;
  keep: number;
  palette: ColorId;
  effect: EffectId;
  shift: number;
  hue0: number;
  hue1: number;
  hueWrap: boolean;
  sat: number;
  lit: number;
  litDark: number;
  background: string;
  light: boolean;
};

export function relativeLuminance(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export function hexToHue(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d === 0) return 188;
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return (((h * 60) % 360) + 360) % 360;
}

export function resolveField(settings: FieldSettings, reducedMotion: boolean): ResolvedField {
  let background = BACKGROUNDS.vacio.color;
  let light = false;
  if (settings.background === "custom" && settings.customBackground) {
    background = settings.customBackground;
    light = relativeLuminance(background) > 0.62;
  } else if (settings.background !== "custom") {
    const preset = BACKGROUNDS[settings.background];
    background = preset.color;
    light = preset.light;
  }
  const keep = (reducedMotion ? 0.8 : 0.76) + settings.trail * (reducedMotion ? 0.08 : 0.2);
  const base = settings.palette === "custom" ? null : PALETTES[settings.palette];
  const hue = hexToHue(settings.customInk ?? "#3ef0ff");
  const custom = base === null;
  return {
    count: settings.count,
    force: reducedMotion ? settings.force * 0.75 : settings.force,
    swirl: reducedMotion ? settings.swirl * 0.55 : settings.swirl,
    keep: Math.min(0.972, keep),
    palette: settings.palette,
    effect: settings.effect,
    shift: reducedMotion ? settings.shift * 0.35 : settings.shift,
    hue0: custom ? (hue - 16 + 360) % 360 : base!.h0,
    hue1: custom ? (hue + 16) % 360 : base!.h1,
    hueWrap: custom ? true : base!.wrap,
    sat: custom ? 100 : base!.s,
    lit: custom ? 64 : base!.l,
    litDark: custom ? 34 : base!.lDark,
    background,
    light,
  };
}

export function hueAt(h0: number, h1: number, wrap: boolean, u: number): number {
  const span = wrap ? (h1 - h0 + 360) % 360 : h1 - h0;
  return (((h0 + span * u) % 360) + 360) % 360;
}

export const STORAGE_KEY = "estela.settings.v2";

export function formatCount(n: number): string {
  return new Intl.NumberFormat("es-MX").format(Math.round(n));
}
