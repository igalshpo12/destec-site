import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, Wrench, BadgeCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { HIDDEN_CATEGORIES, FEATURED_PRODUCT_IDS, formatPrice } from '@/lib/utils';
import { type Side, categoriesHiddenOn, navCategoriesFor, manufacturersFor, MEDICAL_FEATURED_PRODUCT_IDS } from '@/lib/side';
import { brandName, brandColor, productTitle } from '@/lib/brands';
import { isHeavyImage } from '@/lib/heavyImages';
import HomeBanner from './HomeBanner';

/**
 * Store-style home page: banner, category cards (four products each), product rows, brands.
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

function Photo({ p, sizes, className = '' }: { p: Row; sizes: string; className?: string }) {
  return (
    <span className={`relative block bg-white ${className}`}>
      <Image src={p.image_url!} alt="" fill sizes={sizes} className="object-contain p-1.5" />
    </span>
  );
}

function CategoryCard({ label, href, items }: { label: string; href: string; items: Row[] }) {
  return (
    <section className="bg-white rounded-lg p-4 sm:p-5 flex flex-col shadow-[0_1px_3px_rgba(15,27,45,0.12)]" aria-label={label}>
      <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#0f1b2d] leading-tight mb-3">{label}</h2>
      <div className="grid grid-cols-2 gap-x-3 gap-y-3 flex-1 content-start">
        {items.map((p) => (
          <Link key={p.id} href={`/catalog/${p.id}`} className="group block min-w-0">
            <Photo p={p} sizes="(max-width: 639px) 45vw, 170px" className="aspect-square rounded border border-[#eef0f3]" />
            <span className="mt-1.5 block text-[12.5px] leading-snug text-[#33415a] line-clamp-2 group-hover:text-[#1668c7]">
              {productTitle(p)}
            </span>
          </Link>
        ))}
      </div>
      <Link href={href} className="mt-4 inline-flex min-h-[32px] items-center text-[14px] font-semibold text-[#1668c7] hover:underline">
        לכל המוצרים בקטגוריה
      </Link>
    </section>
  );
}

function ProductRow({ title, href, items }: { title: string; href: string; items: Row[] }) {
  if (items.length < 4) return null;
  return (
    <section className="bg-white rounded-lg p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,27,45,0.12)]" aria-label={title}>
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#0f1b2d]">{title}</h2>
        <Link href={href} className="flex-none text-[14px] font-semibold text-[#1668c7] hover:underline">
          לכל המוצרים
        </Link>
      </div>
      <ul className="strip !gap-3 -mx-1 px-1 pb-1">
        {items.map((p) => (
          <li key={p.id} className="w-[150px] sm:w-[176px]">
            <Link href={`/catalog/${p.id}`} className="group block">
              <Photo p={p} sizes="176px" className="h-[150px] sm:h-[176px] rounded border border-[#eef0f3]" />
              {p.manufacturer && (
                <span className="mt-2 block text-[11.5px] font-bold text-[#5b6677]">
                  {brandName(p.manufacturer)}
                </span>
              )}
              <span className="mt-0.5 block text-[13.5px] leading-snug text-[#0f1b2d] line-clamp-2 group-hover:text-[#1668c7]">
                {productTitle(p)}
              </span>
              <span className="mt-1 block text-[13.5px] font-bold text-[#0f1b2d]">
                {p.price != null && p.price > 0 ? formatPrice(p.price, p.currency ?? 'ILS') : <span className="font-medium text-[#5b6677]">מחיר לפי הצעה</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const TRUST = [
  { icon: BadgeCheck, title: 'יבואן ומפיץ מורשה', text: 'פעילים מאז 1998' },
  { icon: ShieldCheck, title: 'ISO 9001 ורישום אמ״ר', text: 'משרד הבריאות' },
  { icon: Wrench, title: 'מעבדת שירות בבת ים', text: 'תיקון, כיול ואחריות' },
  { icon: Truck, title: 'משלוח חינם', text: 'בהזמנה מעל ₪500' },
];

export default async function StoreHome({ side }: { side: Side }) {
  const products = await loadProducts(side);
  const byId = new Map(products.map((p) => [p.id, p]));

  const cards = navCategoriesFor(side)
    .map((c) => {
      const inCat = products.filter((p) => c.dbCategories.includes(p.category ?? ''));
      return { slug: c.slug, label: c.label, items: pickFour(inCat) };
    })
    .filter((c) => c.items.length === 4)
    .slice(0, side === 'medical' ? 6 : 8);

  const featuredIds = side === 'medical' ? MEDICAL_FEATURED_PRODUCT_IDS : FEATURED_PRODUCT_IDS;
  const featured = featuredIds.map((id) => byId.get(id)).filter((p): p is Row => !!p);
  const featuredSet = new Set(featured.map((p) => p.id));
  const newest = [...products]
    .filter((p) => !featuredSet.has(p.id))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .filter((p, i, arr) => arr.findIndex((q) => q.image_url === p.image_url) === i)
    .slice(0, 14);

  const brands = manufacturersFor(side)
    .map((m) => ({ value: m.value, sample: products.find((p) => p.manufacturer === m.value) }))
    .filter((b) => b.sample);

  const firstRow = cards.slice(0, side === 'medical' ? 3 : 4);
  const restRows = cards.slice(firstRow.length);
  const gridCols = side === 'medical' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div dir="rtl" className="bg-[#e6e9ed] pb-8">
      <HomeBanner side={side} />

      <div className="mx-auto max-w-[1500px] px-3 sm:px-5 flex flex-col gap-4 sm:gap-5">
        {/* first row of cards rises over the bottom of the banner on desktop */}
        {firstRow.length > 0 && (
          <div className={`relative z-10 mt-4 md:-mt-28 grid gap-4 sm:gap-5 ${gridCols}`}>
            {firstRow.map((c) => (
              <CategoryCard key={c.slug} label={c.label} href={`/catalog?category=${c.slug}`} items={c.items} />
            ))}
          </div>
        )}

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3 bg-white rounded-lg px-4 py-4 sm:px-6 shadow-[0_1px_3px_rgba(15,27,45,0.12)]">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 min-w-0">
              <Icon className="h-7 w-7 flex-none text-[#1668c7]" aria-hidden />
              <span className="min-w-0">
                <span className="block text-[14px] font-bold text-[#0f1b2d] leading-tight">{title}</span>
                <span className="block text-[12.5px] text-[#5b6677]">{text}</span>
              </span>
            </li>
          ))}
        </ul>

        <ProductRow title="מוצרים מובילים" href={`/catalog?category=${side}`} items={featured} />

        {restRows.length > 0 && (
          <div className={`grid gap-4 sm:gap-5 ${gridCols}`}>
            {restRows.map((c) => (
              <CategoryCard key={c.slug} label={c.label} href={`/catalog?category=${c.slug}`} items={c.items} />
            ))}
          </div>
        )}

        {brands.length > 1 && (
          <section className="bg-white rounded-lg p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,27,45,0.12)]" aria-label="לפי יצרן">
            <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#0f1b2d] mb-3">לפי יצרן</h2>
            <ul className="strip !gap-3 -mx-1 px-1 pb-1">
              {brands.map((b) => (
                <li key={b.value} className="w-[150px] sm:w-[176px]">
                  <Link href={`/catalog?manufacturer=${encodeURIComponent(b.value)}`} className="group block">
                    <Photo p={b.sample!} sizes="176px" className="h-[120px] sm:h-[140px] rounded border border-[#eef0f3]" />
                    <span className="mt-2 flex items-center gap-1.5 text-[15px] font-extrabold text-[#0f1b2d] group-hover:underline">
                      <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: brandColor(b.value).accent }} aria-hidden />
                      {brandName(b.value)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProductRow title="נוספו לאחרונה" href={`/catalog?category=${side}`} items={newest} />
      </div>
    </div>
  );
}
