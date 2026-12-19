import Link from 'next/link';
import Image from 'next/image';

const CHOICES = [
  {
    side: 'dental',
    href: '/dental',
    title: 'דנטלי',
    sub: 'מרפאות שיניים ומעבדות',
    body: 'טורבינות, זוויתנים וידיתנים, מקדחים, יחידות טיפול, מעבדת תיקונים.',
    img: '/studio/jinme-15-dark.jpg',
    alt: 'ידית דנטלית',
  },
  {
    side: 'medical',
    href: '/medical',
    title: 'רפואי',
    sub: 'חדרי ניתוח, מרפאות ובתי חולים',
    body: 'מנועי ניתוח, שאיבה כירורגית, אלקטרוכירורגיה וציוד לרפואה כללית.',
    img: '/studio/vacuson-dark.webp',
    alt: 'Nouvag Vacuson',
  },
] as const;

/** The entry page: one question, two answers. */
export default function SideChooser() {
  return (
    <section dir="rtl" className="bg-[#070b14] text-[#eef2f8]" aria-labelledby="side-chooser-title">
      <div className="max-w-5xl mx-auto px-4 pt-7 pb-8 sm:pt-14 sm:pb-16">
        <div className="text-center mb-5 sm:mb-10">
          <p className="text-[11.5px] font-medium tracking-[0.2em] uppercase text-[#8e9ab3] mb-2">DES · ציוד רפואי ודנטלי</p>
          <h1 id="side-chooser-title" className="font-black text-white" style={{ fontSize: 'clamp(1.45rem, 4vw, 2.5rem)' }}>
            במה נוכל לעזור לכם?
          </h1>
          <p className="hidden sm:block text-[#c3cce0] mt-3">בחרו תחום — נציג לכם את הציוד והשירותים שמתאימים לכם.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {CHOICES.map((c, k) => (
            <Link
              key={c.side}
              href={c.href}
              data-testid={`choose-${c.side}`}
              className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#0d1424] min-h-[190px] sm:min-h-[360px] p-4 sm:p-7 transition-all duration-200 hover:border-[#1e90ff] hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e90ff]"
            >
              <Image
                src={c.img}
                alt={c.alt}
                fill
                priority={k === 0}
                sizes="(max-width: 640px) 50vw, 480px"
                className="object-cover opacity-55 transition-opacity duration-200 group-hover:opacity-75"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-transparent" aria-hidden="true" />
              <span className="relative block">
                <span className="block font-black text-white leading-none" style={{ fontSize: 'clamp(1.6rem, 5vw, 2.6rem)' }}>
                  {c.title}
                </span>
                <span className="block text-[13px] sm:text-base font-semibold text-[#b7c3dd] mt-1.5">{c.sub}</span>
                <span className="hidden sm:block text-sm text-[#aab6cf] mt-3 leading-relaxed">{c.body}</span>
                <span className="inline-flex items-center gap-2 mt-3 sm:mt-5 text-sm font-bold text-white bg-[#1e90ff] rounded-lg px-3.5 py-2 group-hover:bg-[#1273d6] transition-colors">
                  כניסה
                  <span aria-hidden="true">←</span>
                </span>
              </span>
            </Link>
          ))}
        </div>

        <p className="text-center text-xs sm:text-sm text-[#8e9ab3] mt-5 sm:mt-8">
          אפשר לעבור בין התחומים בכל רגע מהתפריט העליון ·{' '}
          <Link href="/repairs" className="underline hover:text-white">מעבדת תיקונים</Link> ·{' '}
          <Link href="/catalog?scope=all" className="underline hover:text-white">כל הקטלוג</Link>
        </p>
      </div>
    </section>
  );
}
