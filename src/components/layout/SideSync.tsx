'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { GATE_EXEMPT, chooseSide, parseSide } from '@/lib/side';

/**
 * Keeps the chosen side in step during client-side navigation (the inline SIDE_INIT script
 * only runs on a full page load): landing on /dental or /medical stores that side, and a
 * visitor who has not chosen yet meets the gate on every page that needs a side.
 */
export default function SideSync() {
  const pathname = usePathname();
  useEffect(() => {
    const side = parseSide(pathname.slice(1));
    if (side) return chooseSide(side);
    const root = document.documentElement;
    if (root.hasAttribute('data-side')) return;
    if (pathname === '/' || GATE_EXEMPT.test(pathname)) root.removeAttribute('data-gate');
    else if (!/bot|crawl|spider|lighthouse|preview/i.test(navigator.userAgent)) root.setAttribute('data-gate', 'on');
  }, [pathname]);
  return null;
}
