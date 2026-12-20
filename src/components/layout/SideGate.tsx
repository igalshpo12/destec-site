import SideChoice from '@/components/layout/SideChoice';

/**
 * Shown over every page until the visitor says which side they are on (globals.css:
 * html[data-gate='on']). The page underneath is already rendered, so a shared product link
 * opens on that product the moment a side is picked.
 */
export default function SideGate() {
  return (
    <div id="side-gate" dir="rtl" role="dialog" aria-modal="true" aria-labelledby="side-gate-title">
      <div className="w-full max-w-3xl mx-auto px-4 py-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/des_logo.png" alt="DES" className="h-14 w-auto mx-auto mb-6" />
        <h2 id="side-gate-title" className="text-center font-black text-[#10203a] text-2xl sm:text-4xl">
          איזה ציוד אתם מחפשים?
        </h2>
        <p className="text-center text-[#5b6677] mt-2 mb-6 sm:mb-8">
          בחרו תחום, והאתר יציג את הציוד שמתאים לכם. אפשר להחליף בכל רגע.
        </p>
        <SideChoice stay />
      </div>
    </div>
  );
}
