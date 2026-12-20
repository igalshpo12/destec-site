'use client';
import { useRouter } from 'next/navigation';
import { SIDES, SIDE_HOME, SIDE_LABEL, chooseSide } from '@/lib/side';

/** דנטלי | רפואי — always on screen, so a visitor can cross to the other side at any time. */
export default function SideSwitch({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) {
  const router = useRouter();
  return (
    <div
      role="group"
      aria-label="החלפת תחום"
      data-testid="side-switch"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-full flex-shrink-0 ${className}`}
      style={{ background: '#eef1f5', border: '1px solid #dfe5ee' }}
    >
      {SIDES.map((side) => (
        <button
          key={side}
          type="button"
          data-side-link={side}
          onClick={() => {
            chooseSide(side);
            onNavigate?.();
            router.push(SIDE_HOME[side]);
          }}
          className="cursor-pointer px-4 py-2 lg:px-3 lg:py-1.5 rounded-full text-[13px] lg:text-xs font-bold whitespace-nowrap transition-colors text-[#4a5568]"
        >
          {SIDE_LABEL[side]}
        </button>
      ))}
    </div>
  );
}
