'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * A sideways row of cards. Touch and trackpad scroll it natively; with a mouse, the two
 * buttons page through it (each is hidden when there is nothing more that way).
 */
export default function RowScroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [can, setCan] = useState({ back: false, more: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    // RTL: scrollLeft is 0 at the start (right edge) and goes negative towards the end
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setCan({ back: pos > 4, more: pos < max - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    // dir 1 = further along the row, which is leftwards in RTL
    el.scrollBy({ left: -dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const btn =
    'hidden md:flex absolute top-[38%] -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-[0_6px_18px_-6px_rgba(26,43,74,0.5)] ring-1 ring-black/10 hover:bg-[var(--side)] hover:text-white transition-colors';

  return (
    <div className="relative">
      <ul ref={ref} aria-label={label} className="strip !gap-4 -mx-5 px-5 lg:mx-0 lg:px-0 pb-2">
        {children}
      </ul>
      {can.back && (
        <button type="button" onClick={() => page(-1)} aria-label="הקודמים" className={`${btn} -right-4`}>
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      )}
      {can.more && (
        <button type="button" onClick={() => page(1)} aria-label="הבאים" className={`${btn} -left-4`}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
