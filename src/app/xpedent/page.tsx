import type { Metadata } from 'next';
import XpedentShowcase, { XpedentMark } from '@/components/sections/XpedentShowcase';

export const metadata: Metadata = {
  title: 'Xpedent — חדש ב־DES',
  description:
    'מוצרי Xpedent חדשים ב־DES: אנדומוטורים MotoSync Pro ו־MotoSync MiNi, סקיילרים SHEL-P8 ו־SHEL-Y, סנדבלסטר CB-D ואבקות פרופי AIR-FLY.',
  alternates: { canonical: 'https://destec.co.il/xpedent' },
};

export default function XpedentPage() {
  return (
    <div dir="rtl" style={{ background: '#f7f8fa' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-12 pb-20">
        <header className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: '#1e90ff' }}>
              חדש ב־DES
            </p>
            <h1 className="font-black" style={{ color: '#1a2b4a', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: 1.1 }}>
              Xpedent מגיעה ל־DES
            </h1>
            <p className="mt-3 text-base sm:text-lg max-w-xl" style={{ color: '#4a5568' }}>
              אנדו, סקיילינג, סנדבלסטינג ופרופילקסיס. לפרטים, זמינות והזמנות — דברו איתנו.
            </p>
          </div>
          <XpedentMark className="hidden sm:inline-block w-32 lg:w-40 flex-shrink-0" color="#1a2b4a" />
        </header>
        <XpedentShowcase />
      </div>
    </div>
  );
}
