import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

// ציוד דנטלי — a named entry into the catalog. The group itself (which DB categories it covers)
// lives in CATALOG_GROUPS in src/lib/utils.ts; the catalog page does the filtering, so
// search, manufacturer filter and pagination keep a single code path.
export const metadata: Metadata = { title: 'ציוד דנטלי' };

export default function DentalEquipmentPage() {
  redirect('/catalog?category=dental');
}
