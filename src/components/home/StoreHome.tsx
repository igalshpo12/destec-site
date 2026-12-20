import Image from 'next/image';
import Link from 'next/link';
import { Search, ArrowLeft, ShieldCheck, Truck, Wrench, BadgeCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { HIDDEN_CATEGORIES, FEATURED_PRODUCT_IDS, formatPrice } from '@/lib/utils';
import { type Side, categoriesHiddenOn, navCategoriesFor, manufacturersFor, MEDICAL_FEATURED_PRODUCT_IDS } from '@/lib/side';
import { brandName, productTitle } from '@/lib/brands';
import { isHeavyImage } from '@/lib/heavyImages';
import { photoBackground, PHOTO_PANEL } from '@/lib/photoBackgrounds';
import RowScroller from './RowScroller';

/**
 * Home page: hero with search, the brands we represent, category tiles, product rows.
 * Everything below the banner comes from the catalogue, so a card can never show a product
 * that is not for sale, and every picture is the product's own photo.
 */

type Row = {
  id: string;
  item_number: string | null;
  name_he: string;
  name_en: string | null;
  manufacturer: string | null;
  model: string | null;
  category: string | null;
  image_url: string | null;
  price: number | null;
  currency: string | null;
  created_at: string;
};

async function loadProducts(side: Side): Promise<Row[]> {
  try {
    const { data, error } = await supabase
      .from('catalog_products')
      .select('id, item_number, name_he, name_en, manufacturer, model, category, image_url, price, currency, created_at')
      .eq('is_active', true)
      .not('image_url', 'is', null)
      .order('sort_order', { ascending: true, nullsFirst: false })
      .limit(1000);
    if (error || !data) return [];
    const hidden = new Set([...HIDDEN_CATEGORIES, ...categoriesHiddenOn(side)]);
    // '/generic/' photos are stand-ins shared by many products, not the product itself — keep them off the home page
    return (data as Row[]).filter((p) => p.image_url && !p.image_url.includes('/generic/') && !isHeavyImage(p.image_url) && !hidden.has(p.category ?? ''));
  } catch {
    return [];
  }
}

/** Up to four products for a card, spread over manufacturers and never two with the same photo. */
function pickFour(rows: Row[]): Row[] {
  const out: Row[] = [];
  const seenImg = new Set<string>();
  const perBrand = new Map<string, number>();
  for (const cap of [1, 2, 4]) {
    for (const p of rows) {
      if (out.length === 4) return out;
      if (out.includes(p) || seenImg.has(p.image_url!)) continue;
      const b = p.manufacturer ?? '-';
      if ((perBrand.get(b) ?? 0) >= cap) continue;
      out.push(p);
      seenImg.add(p.image_url!);
      perBrand.set(b, (perBrand.get(b) ?? 0) + 1);
    }
  }
  return out;
}

/** Per-side colours, both from the DES palette: the logo blue for dental, the DES navy for medical. */
const THEME: Record<Side, { side: string; sideDark: string; soft: string; band: string; name: string }> = {
  dental: { side: '#1e90ff', sideDark: '#1273d6', soft: '#eaf3ff', band: '#1a2b4a', name: 'דנטלי' },
  medical: { side: '#1a2b4a', sideDark: '#1a2b4a', soft: '#e9edf4', band: '#1a2b4a', name: 'רפואי' },
};

/**
 * Product photo on a panel. A photo shot on a tinted background gets a panel of exactly that
 * colour; a white-background photo is blended onto the default panel. Either way no rectangle shows.
 */
function PhotoPanel({ url, sizes, className = '', pad = 'p-4' }: { url: string; sizes: string; className?: string; pad?: string }) {
  const own = photoBackground(url);
  return (
    <span className={`relative block overflow-hidden ${className}`} style={{ background: own ?? PHOTO_PANEL }}>
      <Image
        src={url}
        alt=""
        fill
        sizes={sizes}
        className={`object-contain transition-transform duration-300 group-hover:scale-[1.04] ${own ? '' : `${pad} mix-blend-multiply`}`}
      />
    </span>
  );
}

const HERO: Record<Side, {
  eyebrow: string; title: string; text: string; placeholder: string;
  img: { src: string; alt: string; position?: string; zoom?: number; contain?: boolean };
  caption: { label: string; sub: string; href: string };
  quick: { label: string; href: string }[];
}> = {
  dental: {
    eyebrow: 'יבואן ומפיץ מורשה מאז 1998',
    title: 'ציוד דנטלי, שירות ומעבדה במקום אחד',
    text: 'יחידות טיפול, טורבינות, זוויתנים ומקדחים, עם מעבדת תיקונים משלנו בבת ים.',
    placeholder: 'חיפוש מוצר, דגם או מק״ט',
    img: { src: '/real/ajax-aj25.webp', alt: 'יחידת טיפול דנטלית AJAX AJ25', contain: true },
    caption: { label: 'AJAX AJ25', sub: 'יחידת טיפול דנטלית', href: '/catalog/a8d32c03-6f00-4e7d-84af-bc0da90e5843' },
    quick: [
      { label: 'טורבינות וזוויתנים', href: '/catalog?category=handpieces' },
      { label: 'מקדחים', href: '/catalog?category=drills' },
      { label: 'יחידות טיפול', href: '/catalog?category=clinic' },
      { label: 'תיקונים ושירות', href: '/repairs' },
    ],
  },
  medical: {
    eyebrow: 'יבואן ומפיץ מורשה מאז 1998',
    title: 'ציוד כירורגי ורפואי, עם שירות מקומי',
    text: 'מנועים כירורגיים, מערכות שאיבה ואלקטרוכירורגיה, עם מעבדת שירות משלנו בבת ים.',
    placeholder: 'חיפוש מוצר, דגם או מק״ט',
    img: { src: '/real/nouvag-vacuson-60.webp', alt: 'מערכת השאיבה NOUVAG Vacuson 60 LP', zoom: 1.3 },
    caption: { label: 'NOUVAG Vacuson 60 LP', sub: 'מערכת שאיבה כירורגית', href: '/catalog/240257ad-fab8-462d-8560-ed23aaafe0f8' },
    quick: [
      { label: 'אלקטרוכירורגיה', href: '/catalog?category=med-electro' },
      { label: 'שאיבה והזרקה', href: '/catalog?category=med-suction' },
      { label: 'מנועים כירורגיים', href: '/catalog?category=med-motors' },
      { label: 'תיקונים ושירות', href: '/repairs' },
    ],
  },
};

const TRUST = [
  { icon: BadgeCheck, title: 'יבואן ומפיץ מורשה', text: 'פעילים מאז 1998' },
  { icon: ShieldCheck, title: 'ISO 9001 ורישום אמ״ר', text: 'משרד הבריאות' },
  { icon: Wrench, title: 'מעבדת שירות בבת ים', text: 'תיקון, כיול ואחריות' },
  { icon: Truck, title: 'משלוח חינם', text: 'בהזמנה מעל ₪500' },
];

function Hero({ side }: { side: Side }) {
  const h = HERO[side];
  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, var(--soft) 0%, #ffffff 100%)' }} aria-label="DES">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8 pt-8 pb-10 lg:pt-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14 items-center">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white ps-1.5 pe-4 py-1.5 text-[13px] font-semibold text-navy shadow-[0_1px_2px_rgba(26,43,74,0.12)] ring-1 ring-black/5">
            <span className="rounded-full px-3 py-1 text-[13px] font-extrabold text-white" style={{ background: 'var(--side)' }}>
              DES {THEME[side].name}
            </span>
            {h.eyebrow}
          </p>
          <h1 className="mt-5 font-black text-navy tracking-[-0.02em] leading-[1.06] text-[clamp(2.1rem,4.6vw,3.75rem)] text-balance">{h.title}</h1>
          <p className="mt-4 max-w-[33em] text-[17px] lg:text-[19px] leading-relaxed text-[#44536b]">{h.text}</p>

          <form action="/catalog" role="search" className="mt-7 flex items-center gap-2 rounded-2xl bg-white p-2 shadow-[0_10px_30px_-12px_rgba(26,43,74,0.35)] ring-1 ring-[#d5e0ef] max-w-[560px] focus-within:ring-2 focus-within:ring-[var(--side)]">
            <Search className="ms-2 h-5 w-5 flex-none text-[#7a889c]" aria-hidden />
            <input
              type="search"
              name="q"
              aria-label="חיפוש בקטלוג"
              placeholder={h.placeholder}
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[16px] text-navy placeholder:text-[#8b97a8] outline-none"
            />
            <button type="submit" className="flex-none rounded-xl bg-[var(--side)] px-5 sm:px-7 py-3 text-[15px] font-bold text-white hover:bg-[var(--side-dark)] transition-colors">
              חיפוש
            </button>
          </form>

          <ul className="mt-4 flex flex-wrap gap-2">
            {h.quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="inline-flex min-h-[36px] items-center rounded-full border border-[#cfdcee] bg-white/70 px-3.5 text-[13.5px] font-medium text-navy hover:border-[var(--side)] hover:text-[var(--side-dark)] transition-colors">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0">
          <div className={`relative overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(26,43,74,0.45)] ring-1 ring-black/5 aspect-[4/3] ${h.img.contain ? 'bg-white' : 'bg-[#eff1f3]'}`}>
            <Image
              src={h.img.src}
              alt={h.img.alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 620px"
              className={h.img.contain ? 'object-contain p-[4%]' : 'object-cover'}
              style={{ objectPosition: h.img.position ?? '50% 50%', transform: h.img.zoom ? `scale(${h.img.zoom})` : undefined }}
            />
          </div>
          <Link
            href={h.caption.href}
            className="group absolute bottom-4 right-4 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg ring-1 ring-black/5 hover:bg-white"
          >
            <span>
              <span className="block text-[15px] font-extrabold text-navy" dir="ltr">{h.caption.label}</span>
              <span className="block text-[12.5px] text-[#5b6677]">{h.caption.sub}</span>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white group-hover:bg-[var(--side)] transition-colors">
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ title, href, more }: { title: string; href?: string; more?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 className="text-[24px] lg:text-[30px] font-black tracking-[-0.01em] text-navy">{title}</h2>
      {href && (
        <Link href={href} className="flex-none inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--side-dark)] hover:underline">
          {more ?? 'לכל המוצרים'}
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

function ProductRow({ title, href, items }: { title: string; href: string; items: Row[] }) {
  if (items.length < 4) return null;
  return (
    <section aria-label={title}>
      <SectionHead title={title} href={href} />
      <RowScroller label={title}>
        {items.map((p) => (
          <li key={p.id} className="w-[200px] sm:w-[224px]">
            <Link href={`/catalog/${p.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e3e8ef] bg-white transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(26,43,74,0.45)]">
              <PhotoPanel url={p.image_url!} sizes="224px" className="aspect-square" />
              <span className="flex flex-1 flex-col p-3.5">
                {p.manufacturer && <span className="block text-[12px] font-bold tracking-wide text-[var(--side-dark)]">{brandName(p.manufacturer)}</span>}
                <span className="mt-1 block text-[14.5px] font-semibold leading-snug text-navy line-clamp-2">{productTitle(p)}</span>
                <span className="mt-auto pt-2 block text-[15px] font-extrabold text-navy">
                  {p.price != null && p.price > 0 ? formatPrice(p.price, p.currency ?? 'ILS') : <span className="text-[13.5px] font-medium text-[#5b6677]">מחיר לפי הצעה</span>}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </RowScroller>
    </section>
  );
}

export default async function StoreHome({ side }: { side: Side }) {
  const products = await loadProducts(side);
  const byId = new Map(products.map((p) => [p.id, p]));

  const tiles = navCategoriesFor(side)
    .map((c) => {
      const inCat = products.filter((p) => c.dbCategories.includes(p.category ?? ''));
      return { slug: c.slug, label: c.label, sample: pickFour(inCat)[0] };
    })
    .filter((c) => c.sample)
    // a full last row: 8 tiles in four columns, 6 in three
    .slice(0, side === 'medical' ? 6 : 8);

  const featuredIds = side === 'medical' ? MEDICAL_FEATURED_PRODUCT_IDS : FEATURED_PRODUCT_IDS;
  const featured = featuredIds.map((id) => byId.get(id)).filter((p): p is Row => !!p);
  const featuredSet = new Set(featured.map((p) => p.id));
  const newest = [...products]
    .filter((p) => !featuredSet.has(p.id))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .filter((p, i, arr) => arr.findIndex((q) => q.image_url === p.image_url) === i)
    .slice(0, 14);

  const brands = manufacturersFor(side).filter((m) => products.some((p) => p.manufacturer === m.value));

  return (
    <div
      dir="rtl"
      className="bg-white"
      style={{ '--side': THEME[side].side, '--side-dark': THEME[side].sideDark, '--soft': THEME[side].soft, '--band': THEME[side].band } as React.CSSProperties}
    >
      <Hero side={side} />

      {/* the manufacturers we represent — names only, each opens that manufacturer's products */}
      <div className="border-y border-[#e6ebf2] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8 py-4 flex items-center gap-x-6 gap-y-2 flex-wrap">
          <span className="text-[13px] font-semibold text-[#5b6677]">היצרנים שאנחנו מייצגים</span>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {brands.map((b) => (
              <li key={b.value}>
                <Link href={`/catalog?manufacturer=${encodeURIComponent(b.value)}`} dir="ltr" className="text-[16px] lg:text-[18px] font-extrabold tracking-tight text-[#3a4a63] hover:text-[var(--side-dark)] transition-colors">
                  {brandName(b.value)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 lg:px-8 py-10 lg:py-16 flex flex-col gap-12 lg:gap-16">
        {tiles.length > 0 && (
          <section aria-label="קטגוריות">
            <SectionHead title="קטגוריות" href={`/catalog?category=${side}`} more="לכל הקטלוג" />
            <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${side === 'medical' ? 'md:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'}`}>
              {tiles.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/catalog?category=${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-[#e3e8ef] transition-all hover:ring-2 hover:ring-[var(--side)] hover:shadow-[0_18px_36px_-22px_rgba(26,43,74,0.5)]"
                  >
                    <PhotoPanel url={c.sample!.image_url!} sizes="(max-width: 767px) 46vw, 400px" className="aspect-[4/3]" pad="p-5" />
                    <span className="flex items-center justify-between gap-2 px-4 py-3.5">
                      <span className="text-[15px] sm:text-[17px] font-extrabold leading-tight text-navy">{c.label}</span>
                      <ArrowLeft className="h-4 w-4 flex-none text-[#8b97a8] transition-colors group-hover:text-[var(--side)]" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProductRow title="מוצרים מובילים" href={`/catalog?category=${side}`} items={featured} />

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 rounded-3xl bg-[var(--band)] px-6 py-7 lg:px-10 lg:py-8">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3.5 min-w-0">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/10 text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-bold text-white leading-tight">{title}</span>
                <span className="block text-[13px] text-white/70">{text}</span>
              </span>
            </li>
          ))}
        </ul>

        <ProductRow title="נוספו לאחרונה" href={`/catalog?category=${side}`} items={newest} />
      </div>
    </div>
  );
}
