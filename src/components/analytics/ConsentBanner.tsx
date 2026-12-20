'use client';

interface ConsentBannerProps {
  onAccept: () => void;
  onDecline: () => void;
}

/**
 * Hebrew RTL cookie notice — a slim bar, never a third of a phone screen. Shown only when
 * tracking tags are configured and the visitor has not yet chosen. No third-party script
 * loads until "אישור".
 */
export default function ConsentBanner({ onAccept, onDecline }: ConsentBannerProps) {
  return (
    <div
      dir="rtl"
      role="dialog"
      aria-live="polite"
      aria-label="הסכמה לעוגיות"
      data-consent-banner
      className="fixed inset-x-0 bottom-0 z-[60] bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(16,32,58,0.08)]"
    >
      <div className="mx-auto max-w-5xl ps-[76px] pe-4 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="flex-1 min-w-[200px] text-[13px] leading-snug text-gray-700">
          האתר משתמש בעוגיות למדידת שימוש ולפרסום.{' '}
          <a href="/privacy" className="underline text-[#1a2b4a] hover:text-[#1e6fd0]">מדיניות הפרטיות</a>
        </p>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onAccept}
            className="cursor-pointer px-5 py-2 rounded-lg text-sm font-semibold text-white bg-[#1a2b4a] hover:bg-[#243d6b] transition-colors"
          >
            אישור
          </button>
          <button
            onClick={onDecline}
            className="cursor-pointer px-4 py-2 rounded-lg text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors"
          >
            דחייה
          </button>
        </div>
      </div>
    </div>
  );
}
