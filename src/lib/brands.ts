/**
 * Manufacturer → lead brand colour, shared by every product card.
 *
 * Keys are normalised (upper-case, letters/digits only) so the lookup survives the
 * spelling the catalogue actually stores — `NOUVAG`, `MK-DENT`, `ANTOGYR`, `SPA LED` —
 * as well as the display spelling (`Nouvag`, `MK-dent`, `Anthogyr`).
 * Colours are taken from each manufacturer's own logo / site.
 */
const BRAND_ACCENTS: Record<string, string> = {
  JINME: '#8dc21f', // green
  MDT: '#002060', // navy (logo)
  NOUVAG: '#e9425c', // red
  MKDENT: '#c9a66b', // gold (logo)
  AJAX: '#4c6aff', // blue
  SPALED: '#3fa796', // teal
  LED: '#3fa796',
  ANTOGYR: '#8e44ad', // purple
  ANTHOGYR: '#8e44ad',
  SAESHIN: '#005e85', // petrol blue (logo)
  MICRONX: '#f0b800', // yellow (logo)
  NSK: '#c0392b',
  WH: '#1e3a6e',
  KAVO: '#005baa',
  BIENAIR: '#2c3e50',
  DENTSPLYSIRONA: '#00589b',
};

export const NEUTRAL_BRAND_ACCENT = '#1a2b4a';

export interface BrandColor {
  /** Lead brand colour — used as a fill / stripe, never as small text on white. */
  accent: string;
  /** Text colour that stays readable on top of `accent`. */
  onAccent: string;
  /** False when the manufacturer is unknown and the neutral navy is used. */
  known: boolean;
}

function readableOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lin = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  return luminance > 0.3 ? '#10203a' : '#ffffff';
}

export function brandColor(manufacturer?: string | null): BrandColor {
  const key = (manufacturer || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const accent = BRAND_ACCENTS[key];
  if (!accent) return { accent: NEUTRAL_BRAND_ACCENT, onAccent: '#ffffff', known: false };
  return { accent, onAccent: readableOn(accent), known: true };
}
