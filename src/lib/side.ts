/**
 * The two "sides" of the site — דנטלי / רפואי.
 *
 * A visitor picks a side on the entry page (`/`); the choice is kept in the `des-side`
 * cookie and mirrored on <html data-side="…"> so the header, the home page and the
 * catalogue can follow it.
 *
 * Classification is by DB category and is three-way: dental only, medical only, or both.
 * Anything NOT listed here belongs to both sides, so a new category never disappears.
 */
import { NAV_CATEGORIES, MEDICAL_NAV_CATEGORIES, CATALOG_MANUFACTURERS } from '@/lib/utils';

export type Side = 'dental' | 'medical';
export const SIDES: Side[] = ['dental', 'medical'];
export const SIDE_COOKIE = 'des-side';

export const SIDE_LABEL: Record<Side, string> = { dental: 'דנטלי', medical: 'רפואי' };
export const SIDE_HOME: Record<Side, string> = { dental: '/dental', medical: '/medical' };
export const otherSide = (side: Side): Side => (side === 'dental' ? 'medical' : 'dental');

export function parseSide(value: unknown): Side | null {
  return value === 'dental' || value === 'medical' ? value : null;
}

/** Categories shown only on the dental side. */
export const DENTAL_ONLY_CATEGORIES = [
  // burs
  'מקדחי יהלום', 'מקדחי טונגסטן קרבייד', 'מקדחים לידיתן (HP)', 'מקדחים לזרקוניה', 'מקדחים לזוויתן (RA)', 'מקדחי הליקס',
  // polishing & prophylaxis
  'דיסקים וסטריפים', 'גומיות ליטוש', "פרופיג'ט - MK-DENT",
  // dental handpieces
  'ידיתנים 1:1', 'טורבינות Jinme', 'טורבינות MK-DENT', 'זוויתנים 1:1', 'זוויתנים 1:5 (מגבירי מהירות)',
  // dental motors, implant prosthetics
  'מנועים של חברת Jinme', 'מיקרומוטורים של חברת Jinme', 'מנועים של חברת MK-DENT', 'מנועים טכניים',
  'מברגת טורק חשמלית', 'מברגת מומנט חשמלית', 'מפתחות הברגה', 'מזרקי אספירציה',
  // handpiece care, crown removal
  'שמן פרימיום סינטטלי מלא', 'פיות שימון מכל הסוגים', 'מפתח טורק לסקיילר', 'Safe-Relax',
  // couplings
  'חיבור EMS', 'חיבור SATALEC', 'חיבור Kavo', 'חיבור NSK', 'חיבור W&H',
  // clinic
  'יחידות טיפול דנטליות', 'דימות ורנטגן', 'מדחסי אוויר', 'מערכות ואקום מרכזיות', 'ערכות',
];

/** Categories shown only on the medical side. */
export const MEDICAL_ONLY_CATEGORIES = ['מכשירי רפואה כללית', 'מערכות שאיבה והזרקה'];

// Everything else is shared: אלקטרוכירורגיה, מערכות שליטה ומנועים כירורגיים, ידיתנים כירורגיים,
// עגלות כירורגיות, autoclaves & cleaning — and the oral & maxillofacial surgery range
// (פיזיודיספנסרים + צינורות, פיאזוסארג'רי + טיפים, זוויתני השתלות, Osteo Safe, Exo-Safe),
// which the medical menu lists under "פה ולסת".

/** DB categories that must NOT be shown on `side` (= the other side's exclusive ones). */
export function categoriesHiddenOn(side: Side): string[] {
  return side === 'dental' ? MEDICAL_ONLY_CATEGORIES : DENTAL_ONLY_CATEGORIES;
}

/** Which side a nav category is exclusive to, or null when it has something for both. */
export function navCategoryOnlySide(slug: string): Side | null {
  const cat = NAV_CATEGORIES.find((c) => c.slug === slug) ?? MEDICAL_NAV_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return null;
  for (const side of SIDES) {
    const hidden = categoriesHiddenOn(otherSide(side));
    // every DB category of this nav group is exclusive to `side`
    if (cat.dbCategories.every((c) => hidden.includes(c))) return side;
  }
  return null;
}

/**
 * A `?category=` slug that belongs to the other side's menu. Each side has its own menu, so a
 * visitor only gets here from a shared link or a page of the other side — the catalogue then
 * shows that category in full instead of a clipped (or empty) slice under a foreign heading.
 */
export function categoryOfOtherSide(slug: string, side: Side): boolean {
  if (side === 'medical') return NAV_CATEGORIES.some((c) => c.slug === slug);
  return navCategoryOnlySide(slug) === 'medical';
}

/** The category menu of a side (null / dental = the main menu). */
export const navCategoriesFor = (side: Side | null) => (side === 'medical' ? MEDICAL_NAV_CATEGORIES : NAV_CATEGORIES);

/**
 * Manufacturers whose whole range is dental (as stored in catalog_products.manufacturer).
 * Jinme (implant contra-angles) and Saeshin (physiodispensers, piezo) also sit in the shared
 * oral-surgery range, so they are not listed.
 */
const DENTAL_ONLY_MANUFACTURERS = ['AJAX', 'MDT', 'MK-DENT', 'ATITAN', 'MicroNX'];

export function manufacturerOnlySide(value: string): Side | null {
  return DENTAL_ONLY_MANUFACTURERS.includes(value) ? 'dental' : null;
}

export const manufacturersFor = (side: Side) =>
  CATALOG_MANUFACTURERS.filter((m) => manufacturerOnlySide(m.value) !== otherSide(side));

/** Home-page "מומלצים" for the medical side (catalog_products.id, in display order). */
export const MEDICAL_FEATURED_PRODUCT_IDS: string[] = [
  '240257ad-fab8-462d-8560-ed23aaafe0f8', // NOUVAG Vacuson 60 LP
  '44fa86ba-9998-4ffd-a8b8-50a45ca7cc50', // LED Surtron 300 HP
  'cac6c22e-e93d-4f62-a78c-3fea4b2a27d4', // NOUVAG TCM 3000 BL
  '6093f561-df67-4605-942c-2c82c785a93b', // NOUVAG HighSurg 30
  '92af190d-7937-4d1a-9720-b3ee70a22a13', // NOUVAG LipoSurg
  '2a95b099-9147-41d3-9db8-587bd48cd769', // NOUVAG Dermotome
  'ef5fadf9-181c-4d50-b35a-dbb3e30cd0a6', // NOUVAG Craniotome
  'aaed25e4-c7e8-40e8-83b5-485b732c36b9', // NOUVAG ENT Shaver
  '24cd8c27-cf33-4693-b6f1-8d504cb4bbf1', // LED Surtron 400 HP
  '96e40e37-1593-469e-9836-e371dd992a9f', // NOUVAG Vacuson 60
  '38246388-395c-42af-b7cf-e84dbac56111', // NOUVAG MicroSaws
  '83279a6a-b20d-4ad8-8746-acae0f5792cb', // NOUVAG surgical handpiece NO-1710
];

/**
 * Runs before paint (inlined in <head>-equivalent position by the root layout): a side page
 * sets the cookie; every other page reads it. Keeps <html data-side> in step so CSS can hide
 * the other side's menu entries without a flash and without making pages dynamic.
 */
export const SIDE_INIT = `(function(){try{var d=document.documentElement,p=location.pathname,s=null;
if(p==='/dental'||p==='/medical'){s=p.slice(1);document.cookie='${SIDE_COOKIE}='+s+';path=/;max-age=31536000;samesite=lax';}
else{var m=document.cookie.match(/(?:^|; )${SIDE_COOKIE}=(dental|medical)/);if(m)s=m[1];}
if(s)d.setAttribute('data-side',s);
else if(p!=='/'&&!/^\\/(privacy|terms|accessibility|pay|checkout|auth|api)(\\/|$)/.test(p)&&!/bot|crawl|spider|lighthouse|preview/i.test(navigator.userAgent))d.setAttribute('data-gate','on');}catch(e){}})();`;

/** Pages that work without a side: the entry page itself, legal pages and the payment flow. */
export const GATE_EXEMPT = /^\/(privacy|terms|accessibility|pay|checkout|auth|api)(\/|$)/;

/** Store a side (cookie + <html data-side>) and lift the gate. */
export function chooseSide(side: Side) {
  document.cookie = `${SIDE_COOKIE}=${side};path=/;max-age=31536000;samesite=lax`;
  document.documentElement.setAttribute('data-side', side);
  document.documentElement.removeAttribute('data-gate');
}
