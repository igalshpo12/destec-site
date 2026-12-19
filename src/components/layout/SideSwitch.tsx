import Link from 'next/link';
import { SIDES, SIDE_HOME, SIDE_LABEL } from '@/lib/side';

/** דנטלי | רפואי — always visible, so a visitor can cross to the other side at any time. */
export default function SideSwitch({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) {
  return (
    <div
      role="group"
      aria-label="בחירת תחום"
      data-testid="side-switch"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-full ${className}`}
      style={{ background: '#eef1f5', border: '1px solid #e2e7ee' }}
    >
      {SIDES.map((side) => (
        <Link
          key={side}
          href={SIDE_HOME[side]}
          data-side-link={side}
          onClick={onNavigate}
          className="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors text-[#4a5568]"
        >
          {SIDE_LABEL[side]}
        </Link>
      ))}
    </div>
  );
}
