/**
 * Manufacturer → lead brand colour, shared by every product card.
 *
 * Keys are normalised (upper-case, letters/digits only) so the lookup survives the
 * spelling the catalogue actually stores — `NOUVAG`, `MK-DENT`, `ANTOGYR`, `SPA LED` —
 * as well as the display spelling (`NOUVAG`, `MK-dent`, `Anthogyr`).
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

/**
 * The one spelling of each brand, as the manufacturer writes its own name. Every place that
 * prints a brand goes through `brandName` (a manufacturer value) or `fixBrandSpelling`
 * (free text such as a product title), so the catalogue's raw values — `ANTOGYR`, `SPA LED`,
 * `MK-DENT` — never reach the page.
 */
const BRAND_NAMES: Record<string, string> = {
  XPEDENT: 'XPEDENT',
  NOUVAG: 'NOUVAG',
  JINME: 'Jinme',
  MKDENT: 'MK-dent',
  AJAX: 'AJAX',
  MDT: 'MDT',
  SPALED: 'LED SpA',
  LEDSPA: 'LED SpA',
  LED: 'LED SpA',
  ANTOGYR: 'Anthogyr',
  ANTHOGYR: 'Anthogyr',
  SAESHIN: 'Saeshin',
  MICRONX: 'MicroNX',
  ATITAN: 'A. Titan',
  NSK: 'NSK',
  WH: 'W&H',
  KAVO: 'KaVo',
  BIENAIR: 'Bien-Air',
  DENTSPLYSIRONA: 'Dentsply Sirona',
  CHIRMED: 'CHIRMED',
};

const brandKey = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Display name of a manufacturer value ('' when there is none). */
export function brandName(manufacturer?: string | null): string {
  const raw = (manufacturer || '').trim();
  return BRAND_NAMES[brandKey(raw)] ?? raw;
}

const SPELLING_FIXES: [RegExp, string][] = [
  [/x[- ]?pedent/gi, 'XPEDENT'],
  [/nouvag/gi, 'NOUVAG'],
  [/mk[- ‑]?dent/gi, 'MK-dent'],
  [/jinme/gi, 'Jinme'],
  [/anth?ogyr/gi, 'Anthogyr'],
  [/saeshin/gi, 'Saeshin'],
  [/micro ?nx/gi, 'MicroNX'],
  [/\bkavo\b/gi, 'KaVo'],
  [/bien[- ]?air/gi, 'Bien-Air'],
  [/\bSPA LED\b/g, 'LED SpA'],
];

/** Brand names inside free text (product titles, descriptions) in their one spelling. */
export function fixBrandSpelling(text: string): string {
  return SPELLING_FIXES.reduce((t, [re, name]) => t.replace(re, name), text);
}

type Titled = { name_he?: string | null; name_en?: string | null; item_number?: string | null; model?: string | null; description_he?: string | null };

/** Product title as shown: the full name, brands spelled properly (clamp it in CSS, never cut it). */
export function productTitle(item: Titled): string {
  return fixBrandSpelling((item.name_he?.trim() || item.name_en?.trim() || '').replace(/\s+/g, ' '));
}

const squash = (v: string) => v.toUpperCase().replace(/[^A-Z0-9א-ת]/g, '');

/**
 * Catalogue number and model, each only when it adds something: a value the title already
 * spells out (or that repeats the other one) is dropped — "AJAX-AJ25 / AJAX AJ25 / AJ25" was
 * printing the same thing three times.
 */
export function productCodes(item: Titled): { sku: string; model: string } {
  const title = squash(productTitle(item));
  const said = (v: string) => squash(v).length > 1 && title.includes(squash(v));
  let sku = (item.item_number || '').trim();
  let model = (item.model || '').trim();
  if (sku && said(sku)) sku = '';
  if (model && (said(model) || (sku && squash(sku).includes(squash(model))))) model = '';
  return { sku, model };
}

/** One or two plain sentences for a list row: the opening of the description, no headings or bullets. */
export function productBlurb(item: Titled): string {
  const first = (item.description_he || '')
    .split(/\n/)
    .map((l) => l.trim())
    .find((l) => l && !/^[•\-–*]/.test(l) && !/:$/.test(l));
  if (!first) return '';
  const text = fixBrandSpelling(first.replace(/\s+/g, ' '));
  return squash(text) === squash(productTitle(item)) ? '' : text;
}
