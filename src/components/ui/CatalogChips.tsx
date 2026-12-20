'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';

export interface Chip {
  key: string;
  label: string;
  href: string;
  active: boolean;
  /** brand colour dot */
  dot?: string;
}

/** One horizontal, swipeable row of filter chips; the active chip is scrolled into view. */
export default function ChipRow({ label, chips }: { label: string; chips: Chip[] }) {
  const row = useRef<HTMLDivElement>(null);
  const activeKey = chips.find((c) => c.active)?.key;
  useEffect(() => {
    const el = row.current?.querySelector<HTMLElement>('[aria-current="true"]');
    const box = row.current;
    if (!el || !box) return;
    // centre the active chip without moving the page (scrollIntoView would also scroll vertically)
    box.scrollLeft += el.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - el.offsetWidth) / 2;
  }, [activeKey]);

  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="flex-shrink-0 text-xs font-semibold text-[#5b6677] w-12">{label}</span>
      <div ref={row} className="strip flex-1 min-w-0 -me-4 pe-4 py-1" role="list" aria-label={label}>
        {chips.map((c) => (
          <Link
            key={c.key}
            href={c.href}
            role="listitem"
            aria-current={c.active ? 'true' : undefined}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm transition-colors ${
              c.active
                ? 'bg-[#10203a] border-[#10203a] text-white font-semibold'
                : 'bg-white border-[#dfe5ee] text-[#33415a] hover:border-[#1e90ff]'
            }`}
          >
            {c.dot && <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.dot }} aria-hidden="true" />}
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
