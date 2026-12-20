import { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { supabase, EquipmentWithPrice, inferCategory } from '@/lib/supabase';
import ProductCard from '@/components/ui/ProductCard';
import ChipRow, { type Chip } from '@/components/ui/CatalogChips';
import { brandColor, brandName } from '@/lib/brands';
import { Search, Package, MessageCircle } from 'lucide-react';
import { HIDDEN_CATEGORIES, CATALOG_LIVE, CATALOG_MANUFACTURERS, findCatalogCategory } from '@/lib/utils';
import { type Side, SIDE_COOKIE, SIDE_LABEL, parseSide, categoriesHiddenOn, categoryOfOtherSide, manufacturerOnlySide, otherSide, navCategoriesFor, manufacturersFor } from '@/lib/side';

export const metadata: Metadata = {
  title: 'קטלוג מוצרים',
  description: 'קטלוג ציוד דנטלי ורפואי של DES מהמותגים המובילים — NSK, W&H, KaVo, MK-dent, NOUVAG ועוד.',
};

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 24;

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    manufacturer?: string;
    page?: string;
    /** `all` = ignore the visitor's dental/medical side and show the whole catalogue */
    scope?: string;
  }>;
}

async function fetchCatalogProducts(params: {
  q?: string;
  category?: string;
  manufacturer?: string;
  page?: number;
  /** the visitor's side, when the listing should be limited to it */
  side?: Side | null;
}): Promise<{ items: EquipmentWithPrice[]; total: number }> {
  if (!CATALOG_LIVE) return { items: [], total: 0 };
  const { q, manufacturer, page = 1, side } = params;
  // An equipment group (?category=dental|medical) is a whole side, applied through `side`.
  const category = parseSide(params.category) ? '' : params.category;
  // Internal categories are always hidden; on a side, so are the other side's exclusive ones.
  const hidden = [...HIDDEN_CATEGORIES, ...(side ? categoriesHiddenOn(side) : [])];
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from('catalog_products')
    .select(
      `id, item_number, name_he, name_en, manufacturer, model, category,
       description_he, is_active, image_url, price, currency`,
      { count: 'exact' }
    )
    .eq('is_active', true)
    .not('category', 'in', `(${hidden.map((c) => `"${c}"`).join(',')})`);

  // Price tier filter — only tier=1
  // We'll filter in memory after fetch since left join with eq doesn't chain well for optional join
  // Instead use inner join when we want only priced items — show all and mark price as null if missing

  if (q) {
    query = query.or(
      `name_he.ilike.%${q}%,name_en.ilike.%${q}%,item_number.ilike.%${q}%,model.ilike.%${q}%`
    );
  }

  if (category) {
    // Translate an equipment-group or nav slug to the array of DB categories it covers
    const navEntry = findCatalogCategory(category);
    if (navEntry) {
      query = query.in('category', navEntry.dbCategories);
    } else {
      // Fallback: treat as a raw DB category name
      query = query.eq('category', category);
    }
  }

  if (manufacturer) {
    query = query.eq('manufacturer', manufacturer);
  }

  query = query
    .order('sort_order', { ascending: true, nullsFirst: false })
    .order('name_he', { ascending: true })
    .order('id', { ascending: true })
    .range(from, to);

  const { data, error, count } = await query;

  if (error || !data) return { items: [], total: 0 };

  const items = (data as unknown[]).map((row: unknown) => {
    const r = row as Record<string, unknown>;
    const price = (r.price as number | null) ?? undefined;
    const currency = (r.currency as string | null) ?? undefined;
    const item = { ...r, price, currency } as EquipmentWithPrice;
    // Fall back to inferred category
    if (!item.category) item.category = inferCategory(item);
    return item;
  });

  return { items, total: count || 0 };
}

const pagerBtn =
  'inline-flex items-center justify-center min-w-9 h-9 px-2 sm:min-w-10 sm:h-10 sm:px-3 rounded-lg text-sm transition-colors';

/** Page numbers to show: first, current±1, last — `null` marks a gap. */
function pagerItems(page: number, totalPages: number): (number | null)[] {
  const wanted = [1, page - 1, page, page + 1, totalPages].filter((p) => p >= 1 && p <= totalPages);
  const pages = [...new Set(wanted)].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) out.push(null);
    out.push(p);
  });
  return out;
}

function CatalogContent({ items, total, page, q, category, manufacturer, scope, side, cookieSide, explicit }: {
  /** the request named its own slice (search, manufacturer, group, other side's category) */
  explicit: boolean;
  scope: string;
  /** side the listing is limited to (null = whole catalogue) */
  side: Side | null;
  /** side the visitor chose on the entry page */
  cookieSide: Side | null;
  items: EquipmentWithPrice[];
  total: number;
  page: number;
  q: string;
  category: string;
  manufacturer: string;
}) {
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const scopeHref = (s: string) =>
    `/catalog?${new URLSearchParams({ ...(category && { category }), ...(manufacturer && { manufacturer }), ...(s && { scope: s }) }).toString()}`;
  const pageHref = (p: number) =>
    `/catalog?${new URLSearchParams({ ...(q && { q }), ...(category && { category }), ...(manufacturer && { manufacturer }), ...(scope && { scope }), page: String(p) }).toString()}`;
  const catLabel = category
    ? (findCatalogCategory(category)?.label || category)
    : '';

  return (
    <div className="flex-1 min-w-0">
      {/* Results header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#1a2b4a]">
            {catLabel || brandName(manufacturer) || (q ? `תוצאות: "${q}"` : side ? `קטלוג ${SIDE_LABEL[side]}` : 'כל הקטלוג')}
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {total === 1 ? 'מוצר אחד' : `${total.toLocaleString('he-IL')} מוצרים`}
          </p>
        </div>
        {/* Which slice is on screen, and the way out of it */}
        {cookieSide && !explicit && (
          <p className="text-sm text-gray-500" data-testid="catalog-scope">
            {side ? (
              <>
                מוצג ציוד {SIDE_LABEL[side]} בלבד ·{' '}
                <a href={scopeHref('all')} className="font-semibold text-[#1e6fd0] hover:underline">הצגת כל הקטלוג</a>
              </>
            ) : (
              <>
                מוצג כל הקטלוג ·{' '}
                <a href={scopeHref('')} className="font-semibold text-[#1e6fd0] hover:underline">הצגת ציוד {SIDE_LABEL[cookieSide]} בלבד</a>
              </>
            )}
          </p>
        )}
      </div>

      {/* Grid */}
      {items.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-lg font-medium text-gray-600">לא מצאנו מוצרים מתאימים</p>
          <p className="text-sm mt-1 text-gray-500">נסו מילת חיפוש אחרת, או הסירו את הסינון.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* Pagination — windowed (first · current±1 · last) so it always fits a phone */}
      {totalPages > 1 && (
        <nav
          aria-label="עמודים"
          className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 mt-10"
          dir="ltr"
        >
          {page > 1 && (
            <a href={pageHref(page - 1)} aria-label="העמוד הקודם" className={`${pagerBtn} border border-gray-200 hover:bg-gray-50`}>
              ←
            </a>
          )}
          {pagerItems(page, totalPages).map((p, i) =>
            p === null ? (
              <span key={`gap-${i}`} className="w-5 text-center text-sm text-gray-400" aria-hidden="true">
                …
              </span>
            ) : (
              <a
                key={p}
                href={pageHref(p)}
                aria-current={p === page ? 'page' : undefined}
                className={`${pagerBtn} ${
                  p === page
                    ? 'bg-[#1a2b4a] text-white font-semibold'
                    : 'border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {p}
              </a>
            )
          )}
          {page < totalPages && (
            <a href={pageHref(page + 1)} aria-label="העמוד הבא" className={`${pagerBtn} border border-gray-200 hover:bg-gray-50`}>
              →
            </a>
          )}
        </nav>
      )}
    </div>
  );
}

function CatalogComingSoon() {
  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div
        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
        style={{ background: '#eaf3ff' }}
      >
        <Package className="w-8 h-8" style={{ color: '#1e90ff' }} />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#1a2b4a' }}>
        הקטלוג המקוון שלנו בהקמה
      </h1>
      <p className="text-gray-500 leading-relaxed max-w-xl mx-auto mb-8">
        מגוון רחב של ציוד דנטלי ורפואי מהמותגים המובילים — NSK, W&amp;H, KaVo, NOUVAG, Bien-Air ועוד.
        לקבלת מחירון, בדיקת זמינות והזמנה — צרו קשר ונחזור אליכם במהירות.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="https://wa.me/972548818681"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-xl text-white transition-all hover:-translate-y-0.5"
          style={{ background: '#128c7e' }}
        >
          <MessageCircle className="w-5 h-5" />
          שלחו הודעה ב-WhatsApp
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
          style={{ background: '#1a2b4a', color: '#fff' }}
        >
          צרו קשר
        </Link>
      </div>
    </div>
  );
}

export default async function CatalogPage({ searchParams }: PageProps) {
  if (!CATALOG_LIVE) return <CatalogComingSoon />;
  const sp = await searchParams;
  const q = sp.q || '';
  const category = sp.category || '';
  const manufacturer = sp.manufacturer || '';
  const page = Number(sp.page) || 1;
  const scope = sp.scope === 'all' ? 'all' : '';

  // The side chosen on the entry page limits the listing — unless the visitor asked for
  // everything (scope=all), is searching by text (search always covers the whole catalogue),
  // or opened an equipment group (?category=dental|medical), which names its own slice.
  // A category from the other side's menu, or a manufacturer that only exists there, is a
  // direct request too (shared links, pages of the other side) — never answer it with nothing.
  const cookieSide = parseSide((await cookies()).get(SIDE_COOKIE)?.value);
  const groupSide = parseSide(category); // ?category=dental|medical = that whole side
  const explicit =
    Boolean(q) || groupSide !== null ||
    (cookieSide !== null &&
      (categoryOfOtherSide(category, cookieSide) ||
        (Boolean(manufacturer) && manufacturerOnlySide(manufacturer) === otherSide(cookieSide))));
  const side = groupSide ?? (scope === 'all' || explicit ? null : cookieSide);
  // The filter lists the menu of the side the visitor is on, unless they asked for everything.
  const filterSide = scope === 'all' ? null : (groupSide ?? cookieSide);
  const chipHref = (patch: { category?: string; manufacturer?: string }) => {
    const next = { q, category: groupSide ? '' : category, manufacturer, scope, ...patch };
    const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v)).toString();
    return qs ? `/catalog?${qs}` : '/catalog';
  };
  const categoryChips: Chip[] = [
    { key: '', label: 'הכל', href: chipHref({ category: '' }), active: !category || groupSide !== null },
    ...navCategoriesFor(filterSide).map((c) => ({ key: c.slug, label: c.label, href: chipHref({ category: c.slug }), active: category === c.slug })),
  ];
  const brandChips: Chip[] = [
    { key: '', label: 'הכל', href: chipHref({ manufacturer: '' }), active: !manufacturer },
    ...(filterSide ? manufacturersFor(filterSide) : CATALOG_MANUFACTURERS).map((m) => ({
      key: m.value,
      label: brandName(m.value),
      href: chipHref({ manufacturer: m.value }),
      active: manufacturer === m.value,
      dot: brandColor(m.value).accent,
    })),
  ];

  const { items, total } = await fetchCatalogProducts({ q, category, manufacturer, page, side });

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-4 py-8">
      {/* Filters: two swipeable rows — categories, then brands. The products run below, top to bottom. */}
      <div className="flex flex-col gap-1.5 mb-5">
        <ChipRow label="קטגוריה" chips={categoryChips} />
        <ChipRow label="יצרן" chips={brandChips} />
      </div>

      <div>
        {/* Main content */}
        <CatalogContent
          items={items}
          total={total}
          page={page}
          q={q}
          category={category}
          manufacturer={manufacturer}
          scope={scope}
          side={side}
          cookieSide={cookieSide}
          explicit={explicit}
        />
      </div>
    </div>
  );
}
