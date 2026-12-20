'use client';
import { useRouter, usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { type Side, SIDE_HOME, chooseSide } from '@/lib/side';

const CHOICES: { side: Side; title: string; sub: string; body: string }[] = [
  {
    side: 'dental',
    title: 'ציוד דנטלי',
    sub: 'למרפאות שיניים ולמעבדות',
    body: 'טורבינות וזוויתנים, מקדחים, יחידות טיפול, מנועים ומעבדת תיקונים.',
  },
  {
    side: 'medical',
    title: 'ציוד רפואי',
    sub: 'לחדרי ניתוח, למרפאות ולבתי חולים',
    body: 'מנועים כירורגיים, שאיבה, אלקטרוכירורגיה וכירורגיית פה ולסת.',
  },
];

/**
 * The two answers to "what are you looking for". On the entry page a choice opens that side's
 * home; inside the gate (any other page) it just lifts the gate and the visitor stays where
 * the link brought them.
 */
export default function SideChoice({ stay = false }: { stay?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const pick = (side: Side) => {
    chooseSide(side);
    if (!stay || pathname === '/') router.push(SIDE_HOME[side]);
    else router.refresh();
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
      {CHOICES.map((c) => (
        <button
          key={c.side}
          type="button"
          onClick={() => pick(c.side)}
          data-testid={`choose-${c.side}`}
          className="group text-right cursor-pointer rounded-2xl bg-white border-2 border-[#dfe5ee] p-5 sm:p-7 transition-colors duration-200 hover:border-[#1e90ff] focus-visible:border-[#1e90ff] focus-visible:outline-none"
        >
          <span className="flex items-center justify-between gap-3">
            <span className="font-black text-[#10203a] text-2xl sm:text-3xl leading-none">{c.title}</span>
            <span className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#10203a] text-white transition-colors duration-200 group-hover:bg-[#1e90ff]">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </span>
          </span>
          <span className="block font-semibold text-[#1e6fd0] mt-2">{c.sub}</span>
          <span className="block text-sm text-[#5b6677] mt-2 leading-relaxed">{c.body}</span>
        </button>
      ))}
    </div>
  );
}
