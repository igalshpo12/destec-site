'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import FilterSidebar from '@/components/ui/FilterSidebar';
import type { Side } from '@/lib/side';

/** Catalog filters for phones/tablets: one compact button that opens the filter panel in place. */
export default function MobileFilters({ side = null }: { side?: Side | null }) {
  const params = useSearchParams();
  const [open, setOpen] = useState(false);
  const active = ['category', 'manufacturer'].filter((k) => params.get(k)).length;
  const query = params.toString();

  // Picking a filter navigates — fold the panel so the results are visible again.
  useEffect(() => {
    setOpen(false);
  }, [query]);

  return (
    <div dir="rtl">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-catalog-filters"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#1a2b4a] bg-white border border-gray-200 rounded-xl px-4 py-2.5 transition-colors hover:border-[#1e90ff]"
      >
        <SlidersHorizontal className="w-4 h-4" />
        <span>סינון</span>
        {active > 0 && (
          <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#1a2b4a] text-white text-xs">
            {active}
          </span>
        )}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div id="mobile-catalog-filters" className="mt-3">
          <FilterSidebar side={side} />
        </div>
      )}
    </div>
  );
}
