import Link from 'next/link';
import SideChoice from '@/components/layout/SideChoice';

/** The entry page: one question, two answers. */
export default function SideChooser() {
  return (
    <section dir="rtl" className="bg-[#f3f6fa] border-b border-[#e3e8ef]" aria-labelledby="side-chooser-title">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
        <p className="text-center text-xs font-semibold tracking-[0.18em] text-[#1e6fd0] mb-3">DES · יבוא, שיווק ושירות מאז 1998</p>
        <h1 id="side-chooser-title" className="text-center font-black text-[#10203a] text-[1.75rem] sm:text-5xl leading-tight">
          איזה ציוד אתם מחפשים?
        </h1>
        <p className="text-center text-[#5b6677] mt-3 mb-7 sm:mb-10">
          בחרו תחום, והאתר יציג את הציוד שמתאים לכם. אפשר להחליף בכל רגע.
        </p>
        <SideChoice />
        <p className="text-center text-sm text-[#5b6677] mt-7">
          צריכים תיקון?{' '}
          <Link href="/repairs" className="font-semibold text-[#1e6fd0] underline underline-offset-2">למעבדת השירות</Link>
        </p>
      </div>
    </section>
  );
}
