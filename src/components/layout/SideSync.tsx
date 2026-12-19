'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SIDE_COOKIE, parseSide } from '@/lib/side';

/**
 * Keeps the chosen side in step during client-side navigation (the inline SIDE_INIT script
 * only runs on a full page load): landing on /dental or /medical stores that side.
 */
export default function SideSync() {
  const pathname = usePathname();
  useEffect(() => {
    const side = parseSide(pathname.slice(1));
    if (!side) return;
    document.cookie = `${SIDE_COOKIE}=${side};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.setAttribute('data-side', side);
  }, [pathname]);
  return null;
}
