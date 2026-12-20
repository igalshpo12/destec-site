import { Metadata } from 'next';
import Link from 'next/link';
import HomeLink from '@/components/layout/HomeLink';
import { notFound } from 'next/navigation';
import { supabase, EquipmentWithPrice } from '@/lib/supabase';
import { formatPrice, CATEGORY_LABELS, CATALOG_LIVE } from '@/lib/utils';
import { brandName, fixBrandSpelling, productTitle, productCodes } from '@/lib/brands';
import { MessageCircle, ChevronLeft, ShieldCheck, BadgeCheck, Wrench, Truck, FileText } from 'lucide-react';
import AddToCartButton from '@/components/cart/AddToCartButton';
import AjaxFeatureGallery from '@/components/sections/AjaxFeatureGallery';
import ProductDetails, { parseDescription } from '@/components/ui/ProductDetails';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function fetchOne(id: string): Promise<EquipmentWithPrice | null> {
  const { data, error } = await supabase
    .from('catalog_products')
    .select(
      `id, item_number, name_he, name_en, manufacturer, model, category,
       description_he, description_en, is_active, image_url, price, currency`
    )
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !data) return null;

  const r = data as Record<string, unknown>;
  return {
    ...r,
    price: (r.price as number | null) ?? undefined,
    currency: (r.currency as string | null) ?? undefined,
  } as EquipmentWithPrice;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  if (!CATALOG_LIVE) return { title: 'מוצר' };
  const item = await fetchOne(id);
  if (!item) return { title: 'מוצר לא נמצא' };
  const name = productTitle(item) || 'מוצר';
  return {
    title: name,
    description: fixBrandSpelling((item.description_he || '').split('\n')[0]) || `${name} — ${brandName(item.manufacturer) || 'DES'} · מיובא ומשווק בישראל על ידי DES.`,
  };
}

function WarrantyRow({ label, months }: { label: string; months: number | null | undefined }) {
  if (!months) return null;
  return (
    <div className="flex items-center justify-between text-sm py-2" style={{ borderBottom: '1px solid #f0f2f5' }}>
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold" style={{ color: '#1a2b4a' }}>{months} חודשים</span>
    </div>
  );
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!CATALOG_LIVE) notFound();

  const item = await fetchOne(id);
  if (!item) notFound();

  const name = productTitle(item);
  const maker = brandName(item.manufacturer);
  const { sku, model } = productCodes(item);
  const categoryLabel = item.category ? fixBrandSpelling(CATEGORY_LABELS[item.category] || item.category) : null;
  const image = item.image_url || null;

  const { intro, features, specs } = parseDescription(item.description_he ? fixBrandSpelling(item.description_he) : item.description_he);

  const hasWarranty =
    item.warranty_purchase_months || item.warranty_repair_months || item.warranty_manufacturer_months;

  const waText = encodeURIComponent(
    `שלום, אני מעוניין בפרטים על: ${name}${item.item_number ? ` (${item.item_number})` : ''}`
  );

  return (
    <div dir="rtl" className="max-w-6xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-6" aria-label="פירורי לחם">
        <HomeLink className="hover:text-[#1e90ff] transition-colors">בית</HomeLink>
        <ChevronLeft className="w-3.5 h-3.5" />
        <Link href="/catalog" className="hover:text-[#1e90ff] transition-colors">קטלוג</Link>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-gray-600 truncate max-w-[50vw]">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div
          className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden flex items-center justify-center"
          style={{ background: '#ffffff', border: '1px solid #e8ecf0' }}
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={name} className="w-full h-full object-contain p-6" />
          ) : (
            <span className="text-gray-400 text-sm">תמונה תתווסף בקרוב</span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {(maker || categoryLabel) && (
            <p className="text-sm font-semibold mb-2" style={{ color: '#1e6fd0' }}>
              {maker && <bdi dir="ltr">{maker}</bdi>}
              {maker && categoryLabel && ' · '}
              {categoryLabel}
            </p>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-2" style={{ color: '#1a2b4a' }}>
            {name}
          </h1>

          {(sku || model) && (
            <p className="text-sm text-gray-500 mb-5">
              {sku && <>מק״ט <bdi dir="ltr" className="font-mono">{sku}</bdi></>}
              {sku && model && ' · '}
              {model && <>דגם <bdi dir="ltr" className="font-mono">{model}</bdi></>}
            </p>
          )}

          {intro && (
            <div className="text-gray-600 leading-relaxed mb-6 whitespace-pre-line">{intro}</div>
          )}

          {/* Price */}
          <div className="rounded-2xl p-5 mb-5" style={{ background: '#f8f9fb', border: '1px solid #e8ecf0' }}>
            {item.price ? (
              <>
                <div className="font-black" style={{ color: '#1a2b4a', fontSize: '1.8rem', lineHeight: 1 }}>
                  {formatPrice(item.price, item.currency || 'ILS')}
                </div>
                <div className="text-xs text-gray-400 mt-1">כולל מע״מ</div>
              </>
            ) : (
              <div className="text-gray-700 font-medium">המחיר נמסר בהצעת מחיר. שלחו בקשה ונחזור אליכם עם מחיר וזמינות.</div>
            )}
          </div>

          {/* Add to cart */}
          <AddToCartButton item={item} variant="full" className="mb-3" />

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a
              href={`https://wa.me/972548818681?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-xl text-white transition-all hover:-translate-y-0.5"
              style={{ background: '#128c7e' }}
            >
              <MessageCircle className="w-5 h-5" />
              שאלה ב-WhatsApp
            </a>
          </div>

          {/* Warranty */}
          {hasWarranty && (
            <div className="rounded-2xl p-5" style={{ background: '#fff', border: '1px solid #e8ecf0' }}>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4" style={{ color: '#22c55e' }} />
                <h2 className="font-bold text-sm" style={{ color: '#1a2b4a' }}>אחריות</h2>
              </div>
              <WarrantyRow label="אחריות רכישה" months={item.warranty_purchase_months} />
              <WarrantyRow label="אחריות תיקון" months={item.warranty_repair_months} />
              <WarrantyRow label="אחריות יצרן" months={item.warranty_manufacturer_months} />
            </div>
          )}

          {/* What every purchase from DES comes with */}
          <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
            <li className="flex items-start gap-2.5 [&>svg]:mt-0.5">
              <BadgeCheck className="w-4 h-4 flex-shrink-0 text-[#1e6fd0]" aria-hidden="true" />
              <span>{maker ? <>מוצר מקורי של <bdi dir="ltr">{maker}</bdi>, מיובא ומשווק בישראל על ידי DES</> : 'מיובא ומשווק בישראל על ידי DES'}</span>
            </li>
            <li className="flex items-start gap-2.5 [&>svg]:mt-0.5">
              <Wrench className="w-4 h-4 flex-shrink-0 text-[#1e6fd0]" aria-hidden="true" />
              <span>שירות ותיקונים במעבדת DES בבת ים</span>
            </li>
            <li className="flex items-start gap-2.5 [&>svg]:mt-0.5">
              <Truck className="w-4 h-4 flex-shrink-0 text-[#1e6fd0]" aria-hidden="true" />
              <span>משלוח חינם בהזמנה מעל ₪500</span>
            </li>
          </ul>
        </div>
      </div>

      <ProductDetails features={features} specs={specs} />
      {item.manufacturer === 'AJAX' && <AjaxFeatureGallery model={item.model} />}
      {item.item_number === 'AJAX-AJ25' && (
        <p className="mt-6 text-sm">
          <a href="/ajax/aj25/AJAX-AJ25-brochure.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#1e6fd0] underline underline-offset-2">
            <FileText className="w-4 h-4" aria-hidden="true" />
            קטלוג היצרן ל-AJ25 (PDF, באנגלית)
          </a>
        </p>
      )}
    </div>
  );
}
