import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { XPEDENT_PRODUCTS, XpedentMark } from './XpedentShowcase';

/** Home-page teaser for the XPEDENT line — links to /xpedent. */
export default function XpedentTeaser() {
  return (
    <section dir="rtl" className="py-16" style={{ background: '#ffffff' }} aria-labelledby="xpedent-teaser">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: '#1e90ff' }}>
              חדש ב־DES
            </p>
            <h2 id="xpedent-teaser" className="font-black" style={{ color: '#1a2b4a', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              XPEDENT מגיעה ל־DES
            </h2>
          </div>
          <XpedentMark className="hidden sm:inline-block w-28 flex-shrink-0" color="#1a2b4a" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {XPEDENT_PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              href="/xpedent"
              className="group block overflow-hidden rounded-2xl"
              style={{ background: p.bg }}
              aria-label={`${p.name} — ${p.cat}`}
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/xpedent/${p.slug}.webp`}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{ objectPosition: '100% 50%' }}
                />
              </div>
              <div className="px-3 sm:px-5 pt-1 pb-3 sm:pb-5">
                <p dir="ltr" className="font-black text-right text-base sm:text-xl" style={{ color: '#15161c', letterSpacing: '-0.01em' }}>
                  {p.name}
                </p>
                <p className="text-[0.7rem] sm:text-sm" style={{ color: '#5b6170' }}>
                  {p.cat}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/xpedent"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: '#1a2b4a' }}
          >
            לכל מוצרי XPEDENT
            <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
