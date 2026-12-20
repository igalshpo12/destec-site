'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { EquipmentWithPrice } from '@/lib/supabase';
import { formatPrice } from '@/lib/utils';
import AddToCartButton from '@/components/cart/AddToCartButton';
import { brandColor, brandName, productTitle, productCodes, productBlurb } from '@/lib/brands';


/** Returns an inline SVG icon for the given category slug */
function getCategoryIcon(category: string): ReactNode {
  const iconProps = {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: '#1a2b4a',
    strokeWidth: '2.5',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: { opacity: 0.35, width: '42%', height: '42%' },
  };

  switch (category) {
    case 'turbines':
      // Turbine / fan blade — circular, 4 blades
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="5" />
          {/* 4 blade arcs */}
          <path d="M32 27 C28 16, 18 14, 16 20 C14 26, 22 28, 27 29" />
          <path d="M37 32 C48 28, 50 18, 44 16 C38 14, 36 22, 35 27" />
          <path d="M32 37 C36 48, 46 50, 48 44 C50 38, 42 36, 37 35" />
          <path d="M27 32 C16 36, 14 46, 20 48 C26 50, 28 42, 29 37" />
        </svg>
      );

    case 'angles':
      // Contra-angle handpiece — angled tube
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <path d="M14 48 L34 28" strokeWidth="5" strokeLinecap="round" />
          <path d="M34 28 L34 16" strokeWidth="5" strokeLinecap="round" />
          <circle cx="34" cy="12" r="4" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
          <rect x="10" y="44" width="8" height="12" rx="2" transform="rotate(-45 14 50)" />
        </svg>
      );

    case 'handpieces':
      // Straight handpiece silhouette
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <rect x="12" y="28" width="40" height="8" rx="4" />
          <circle cx="52" cy="32" r="3" />
          <rect x="14" y="30" width="6" height="4" rx="1" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
          <rect x="22" y="30" width="4" height="4" rx="1" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
        </svg>
      );

    case 'drills':
      // Drill bit — pointed spiral
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <line x1="32" y1="8" x2="32" y2="52" />
          <path d="M26 52 L32 60 L38 52" />
          {/* Spiral flutes */}
          <path d="M26 16 Q32 20 38 16" />
          <path d="M26 24 Q32 28 38 24" />
          <path d="M26 32 Q32 36 38 32" />
          <path d="M26 40 Q32 44 38 40" />
          <rect x="24" y="8" width="16" height="6" rx="2" />
        </svg>
      );

    case 'motors':
      // Gear / motor icon
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="9" />
          <circle cx="32" cy="32" r="3" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
          {/* 8 teeth */}
          {[0,45,90,135,180,225,270,315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 32 + 13 * Math.cos(rad);
            const y1 = 32 + 13 * Math.sin(rad);
            const x2 = 32 + 19 * Math.cos(rad);
            const y2 = 32 + 19 * Math.sin(rad);
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="3" strokeLinecap="round" />;
          })}
        </svg>
      );

    case 'surgery':
    case 'electrosurgery':
      // Scalpel
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <path d="M16 48 L44 20" strokeWidth="3" />
          <path d="M44 20 L50 14 L52 16 L46 22 Z" fill="#1a2b4a" fillOpacity="0.4" />
          <path d="M44 20 L40 28 L46 26 Z" fill="#1a2b4a" fillOpacity="0.35" />
        </svg>
      );

    case 'sterilization':
      // Autoclave / flask
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <rect x="18" y="28" width="28" height="22" rx="4" />
          <rect x="14" y="24" width="36" height="6" rx="2" />
          <rect x="26" y="12" width="12" height="14" rx="2" />
          <line x1="24" y1="36" x2="40" y2="36" />
          <line x1="24" y1="42" x2="40" y2="42" />
        </svg>
      );

    case 'prophylaxis':
    case 'scalers':
      // Tooth with brush strokes
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          {/* Tooth */}
          <path d="M20 16 C20 12, 26 10, 32 12 C38 10, 44 12, 44 16 C46 22, 44 30, 40 40 C38 46, 36 52, 34 52 C32 52, 32 48, 32 48 C32 48, 32 52, 30 52 C28 52, 26 46, 24 40 C20 30, 18 22, 20 16 Z" />
          {/* Brush lines */}
          <line x1="46" y1="22" x2="54" y2="22" strokeWidth="2.5" />
          <line x1="48" y1="28" x2="56" y2="28" strokeWidth="2.5" />
          <line x1="46" y1="34" x2="54" y2="34" strokeWidth="2.5" />
        </svg>
      );

    case 'restorative':
      // Tooth icon
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <path d="M20 16 C20 12, 26 10, 32 12 C38 10, 44 12, 44 16 C46 22, 44 30, 40 40 C38 46, 36 52, 34 52 C32 52, 32 48, 32 48 C32 48, 32 52, 30 52 C28 52, 26 46, 24 40 C20 30, 18 22, 20 16 Z" />
          <path d="M26 18 C28 16, 36 16, 38 18" strokeWidth="1.5" />
        </svg>
      );

    default:
      // Medical cross
      return (
        <svg {...iconProps} viewBox="0 0 64 64">
          <rect x="28" y="12" width="8" height="40" rx="4" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
          <rect x="12" y="28" width="40" height="8" rx="4" fill="#1a2b4a" fillOpacity="0.4" stroke="none" />
        </svg>
      );
  }
}

interface Props {
  item: EquipmentWithPrice;
  showSaleBadge?: boolean;
}

/**
 * One product. On a phone it is a row — photo beside the text, one product per line, read
 * top to bottom like a shop's search results; from 640px it stands up as a card in a grid.
 * Every fact appears once: brand, full title, a line of description, and the catalogue
 * number only when the title does not already carry it.
 */
export default function ProductCard({ item, showSaleBadge = false }: Props) {
  const brand = brandColor(item.manufacturer);
  const maker = brandName(item.manufacturer);
  const title = productTitle(item);
  const { sku, model } = productCodes(item);
  const blurb = productBlurb(item);
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(item.image_url) && !imgError;

  return (
    <article
      dir="rtl"
      className="group relative flex sm:flex-col bg-white rounded-xl overflow-hidden border border-[#e3e8ef] transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(16,32,58,0.10)] focus-within:shadow-[0_8px_24px_rgba(16,32,58,0.10)]"
      style={{ borderInlineStart: `4px solid ${brand.accent}` }}
    >
      {/* Whole-card click target (stretched link) — sits under the visible content */}
      <Link href={`/catalog/${item.id}`} aria-label={title || 'פרטי מוצר'} className="absolute inset-0 z-[1]" />

      <div
        className="relative flex-shrink-0 w-[116px] min-[400px]:w-[132px] sm:w-full self-stretch sm:aspect-[4/3] min-h-[116px] flex items-center justify-center"
        style={{ background: hasPhoto ? '#ffffff' : '#f3f6f9' }}
      >
        {hasPhoto ? (
          <Image
            src={item.image_url!}
            alt={title}
            fill
            className="object-contain p-2 sm:p-4"
            onError={() => setImgError(true)}
            sizes="(max-width: 639px) 132px, (max-width: 1023px) 50vw, 25vw"
          />
        ) : (
          getCategoryIcon(item.category || '')
        )}
        {showSaleBadge && (
          <span className="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#92400e] text-[#fde68a]">
            מבצע
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 min-w-0 p-3 sm:p-4 gap-1.5 sm:border-t sm:border-[#eef1f5]">
        {maker && (
          <span
            className="self-start text-[11px] font-bold leading-none px-2 py-1 rounded-full"
            dir="ltr"
            style={{ background: brand.accent, color: brand.onAccent, letterSpacing: '0.03em' }}
          >
            {maker}
          </span>
        )}

        <h3 className="font-bold text-[15px] leading-snug text-[#10203a] line-clamp-3 sm:line-clamp-2" title={title}>
          {title}
        </h3>

        {blurb && <p className="text-[13px] leading-relaxed text-[#5b6677] line-clamp-2">{blurb}</p>}

        {(sku || model) && (
          <p className="text-xs text-[#6b7686]">
            {sku && (
              <>
                מק״ט <bdi dir="ltr" className="font-mono">{sku}</bdi>
              </>
            )}
            {sku && model && ' · '}
            {model && (
              <>
                דגם <bdi dir="ltr" className="font-mono">{model}</bdi>
              </>
            )}
          </p>
        )}

        <div className="flex items-end justify-between gap-2 mt-auto pt-2">
          <div className="min-w-0">
            {item.price ? (
              <>
                <div className="font-black text-[#10203a] text-lg leading-none">{formatPrice(item.price, item.currency || 'ILS')}</div>
                <div className="text-[11px] mt-1 text-[#6b7686]">כולל מע״מ</div>
              </>
            ) : (
              <span className="text-xs text-[#6b7686] whitespace-nowrap">מחיר לפי הצעה</span>
            )}
          </div>
          <AddToCartButton item={item} accent={brand.accent} />
        </div>
      </div>
    </article>
  );
}
