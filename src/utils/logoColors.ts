export type LogoExposureMode = 'overexpose' | 'invert';

export interface LogoTheme {
  topBg: string;
  bottomBg: string;
  exposureMode: LogoExposureMode;
}

export interface LogoPreset {
  id: string;
  label: { es: string; en: string };
  topBg: string;
  bottomBg: string;
}

export const DEFAULT_LOGO_THEME: LogoTheme = {
  topBg: '#FFFFFF',
  bottomBg: '#1C1C1A',
  exposureMode: 'overexpose',
};

export const LOGO_PRESETS: LogoPreset[] = [
  {
    id: 'monochrome',
    label: { es: 'Monocromo', en: 'Monochrome' },
    topBg: '#FFFFFF',
    bottomBg: '#1C1C1A',
  },
  {
    id: 'sierra-pine',
    label: { es: 'Pino Sierra', en: 'Sierra Pine' },
    topBg: '#F4F2EC',
    bottomBg: '#1B4332',
  },
  {
    id: 'concrete',
    label: { es: 'Concreto', en: 'Concrete' },
    topBg: '#D8D5CE',
    bottomBg: '#272624',
  },
  {
    id: 'sillar',
    label: { es: 'Sillar y Óxido', en: 'Limestone & Rust' },
    topBg: '#EFE9DE',
    bottomBg: '#6E2E1F',
  },
  {
    id: 'cobalt',
    label: { es: 'Cobalto', en: 'Architectural Blue' },
    topBg: '#F3F5F8',
    bottomBg: '#1B365D',
  },
];

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function hexToRgb(hex: string): RgbColor {
  const clean = hex.replace('#', '').trim();
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);

  const num = Number.parseInt(normalized, 16);
  if (Number.isNaN(num)) {
    return { r: 28, g: 28, b: 26 };
  }

  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex({ r, g, b }: RgbColor): string {
  const toHex = (value: number) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function mixRgb(a: RgbColor, b: RgbColor, weightB: number): RgbColor {
  const w = Math.max(0, Math.min(1, weightB));
  return {
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
  };
}

/**
 * Computes WCAG 2.1 relative luminance (0 = black, 1 = white).
 */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Derives an overexposed / high-contrast letter tone based on the panel's background color.
 * - Against dark backgrounds: overexposes upward toward luminous white subtly tinted by the background hue.
 * - Against light backgrounds: anchors downward into deep charcoal subtly infused with the background hue.
 * - In 'invert' mode: uses the opposing panel's color when contrast is strong, otherwise auto-overexposes for legibility.
 */
export function computeLetterTone(
  panelBgHex: string,
  oppositeBgHex: string,
  mode: LogoExposureMode = 'overexpose'
): string {
  if (mode === 'invert' && getContrastRatio(panelBgHex, oppositeBgHex) >= 4.2) {
    return oppositeBgHex.toUpperCase();
  }

  const bgRgb = hexToRgb(panelBgHex);
  const luminance = getRelativeLuminance(panelBgHex);

  // Neutral near-black / near-white preserve pure classic architectural black & white
  const maxChannel = Math.max(bgRgb.r, bgRgb.g, bgRgb.b);
  const minChannel = Math.min(bgRgb.r, bgRgb.g, bgRgb.b);
  const chroma = maxChannel - minChannel;

  if (luminance < 0.38) {
    // Dark background -> overexposed luminous highlight
    if (chroma < 14) {
      return '#FFFFFF';
    }
    return rgbToHex(mixRgb(bgRgb, { r: 255, g: 255, b: 255 }, 0.88));
  }

  // Light or mid-bright background -> deep over-saturated/dense dark tone
  if (chroma < 14) {
    return '#1C1C1A';
  }
  return rgbToHex(mixRgb(bgRgb, { r: 18, g: 18, b: 17 }, 0.84));
}

export function resolveLogoColors(theme: LogoTheme) {
  return {
    topBg: theme.topBg,
    bottomBg: theme.bottomBg,
    topLetters: computeLetterTone(theme.topBg, theme.bottomBg, theme.exposureMode),
    bottomLetters: computeLetterTone(theme.bottomBg, theme.topBg, theme.exposureMode),
  };
}

/**
 * Generates a standalone editable SVG string matching the exact 1:2 monogram geometry.
 */
export function generateStandaloneLogoSvg(theme: LogoTheme): string {
  const { topBg, bottomBg, topLetters, bottomLetters } = resolveLogoColors(theme);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200" width="500" height="1000" role="img" aria-label="ESTUDIO - V I I.I. Logo">
  <rect x="0" y="0" width="100" height="100" fill="${topBg}" />
  <rect x="0" y="100" width="100" height="100" fill="${bottomBg}" />
  <g fill="${topLetters}">
    <rect x="25.5" y="21" width="8.2" height="72" />
    <rect x="45.9" y="21" width="8.2" height="72" />
    <rect x="66.3" y="21" width="8.2" height="72" />
  </g>
  <polygon points="27.5,107 36.2,107 50,152.5 63.8,107 72.5,107 50,182" fill="${bottomLetters}" />
</svg>`;
}
