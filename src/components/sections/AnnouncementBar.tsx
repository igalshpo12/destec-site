'use client';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div
      dir="rtl"
      className="relative flex items-center justify-center py-2 px-10 text-xs sm:text-sm"
      style={{
        background: 'var(--side, #1e90ff)',
        color: '#fff',
      }}
    >
      <span className="font-medium truncate">
        משלוח חינם בהזמנה מעל ₪500
        <span className="hidden sm:inline"> &nbsp;·&nbsp; יבואן מורשה ומפיץ רשמי &nbsp;·&nbsp; מעבדת שירות ותיקונים &nbsp;·&nbsp; ISO 9001</span>
      </span>
      <button
        onClick={() => setVisible(false)}
        aria-label="סגירת ההודעה"
        className="absolute left-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-60"
        style={{ color: '#fff' }}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
