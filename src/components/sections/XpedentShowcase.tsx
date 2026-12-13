import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { XpedentLoop, Xpedent360 } from './XpedentMotion';

/**
 * Xpedent product showcase — an ads-style presentation, not catalogue rows.
 * public/xpedent/<slug>.mp4 are silent, text-free loops (product sits in the right half
 * of a 16:9 frame) with <slug>.webp as the matching poster; every word is live text. No prices, no specs, no cart:
 * copy is limited to the model name, its category and a short headline.
 */
export type XpedentProduct = {
  slug: string;
  name: string;
  nameSub?: string;
  cat: string;
  head: [string, string];
  accent: string;
  /** page colour the clip fades into (matches its left edge) */
  bg: string;
  /** has an on-demand 3D viewer in public/xpedent/360 */
  spin?: boolean;
};

export const XPEDENT_PRODUCTS: XpedentProduct[] = [
  { slug: 'motosync-pro', name: 'MotoSync Pro', cat: 'אנדומוטור Brushless + אפקס לוקייטור', head: ['מנוע ואפקס.', 'במכשיר אחד.'], accent: '#c81e92', bg: '#f7f0f0', spin: true },
  { slug: 'motosync-mini', name: 'MotoSync MiNi', cat: 'אנדומוטור Brushless + אפקס לוקייטור', head: ['קטן.', 'שניים באחד.'], accent: '#c81e92', bg: '#f0e8e9', spin: true },
  { slug: 'shel-p8', name: 'SHEL-P8', cat: 'סקיילר אולטרסוני', head: ['סקיילר.', 'עם מיכל מים מובנה.'], accent: '#0c7f9c', bg: '#ececf6' },
  { slug: 'shel-y', name: 'SHEL-Y', cat: 'סקיילר אולטרסוני', head: ['סקיילר אולטרסוני.', 'חדש במרפאה.'], accent: '#2f49d8', bg: '#e3e5f3' },
  { slug: 'cb-d', name: 'CB-D', nameSub: 'Blast DualCare', cat: 'סנדבלסטר אלומינה', head: ['סנדבלסטר אלומינה.', 'קומפקטי.'], accent: '#565c68', bg: '#e4dddd' },
  { slug: 'airfly', name: 'AIR-FLY', nameSub: 'PX-1 · PX-2 · PX-3', cat: 'אבקת פרופי', head: ['שלוש אבקות.', 'מותג אחד.'], accent: '#c93a80', bg: '#efeef3' },
];

const wa = (name: string) =>
  'https://wa.me/972548818681?text=' + encodeURIComponent(`שלום, אשמח לקבל פרטים על ${name} של Xpedent`);

export function XpedentMark({ className = '', color = '#5b6170' }: { className?: string; color?: string }) {
  return (
    <span
      role="img"
      aria-label="Xpedent"
      className={`inline-block ${className}`}
      style={{
        aspectRatio: '509 / 284',
        background: color,
        WebkitMask: 'url(/xpedent/xpedent-mark.png) center / contain no-repeat',
        mask: 'url(/xpedent/xpedent-mark.png) center / contain no-repeat',
      }}
    />
  );
}

function Copy({ p }: { p: XpedentProduct }) {
  return (
    <>
      <p className="text-[0.7rem] sm:text-xs font-bold tracking-[0.18em]" style={{ color: p.accent }}>
        חדש ב־DES
      </p>
      <h3
        dir="ltr"
        className="font-black mt-2 text-right"
        style={{ color: '#15161c', fontSize: 'clamp(1.9rem, 3.7vw, 3.1rem)', lineHeight: 1, letterSpacing: '-0.02em' }}
      >
        {p.name}
      </h3>
      {p.nameSub && (
        <p dir="ltr" className="mt-2 text-sm font-medium text-right" style={{ color: '#5b6170' }}>
          {p.nameSub}
        </p>
      )}
      <p className="mt-2 text-sm sm:text-base" style={{ color: '#5b6170' }}>
        {p.cat}
      </p>
      <p className="mt-5 font-extrabold" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 2rem)', lineHeight: 1.15, color: '#15161c' }}>
        {p.head[0]}
        <br />
        <span style={{ color: p.accent }}>{p.head[1]}</span>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={wa(p.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
          style={{ background: '#1a2b4a' }}
        >
          <MessageCircle size={16} aria-hidden="true" />
          לפרטים והזמנות
        </a>
        {p.spin && <Xpedent360 slug={p.slug} name={p.name} accent={p.accent} />}
        <Link href="/contact" className="text-sm font-semibold underline underline-offset-4" style={{ color: '#1a2b4a' }}>
          צרו קשר
        </Link>
      </div>
    </>
  );
}

export default function XpedentShowcase() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {XPEDENT_PRODUCTS.map((p, i) => (
        <article
          key={p.slug}
          dir="rtl"
          aria-label={`${p.name} — ${p.cat}`}
          className="relative overflow-hidden rounded-3xl"
          style={{ background: p.bg, boxShadow: '0 1px 2px rgba(20,20,40,.05), 0 14px 36px rgba(20,20,40,.07)' }}
        >
          {/* Desktop: wide panel — still anchored right and melted into the panel colour, copy on the left */}
          <div className="hidden md:block relative" style={{ aspectRatio: '2.15 / 1' }}>
            <XpedentLoop
              slug={p.slug}
              alt={`${p.name} של Xpedent — ${p.cat}`}
              eager={i === 0}
              className="absolute inset-y-0 right-0 h-full w-auto max-w-none"
              style={{
                aspectRatio: '16 / 9',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 26%)',
                maskImage: 'linear-gradient(to right, transparent 0%, #000 26%)',
              }}
            />
            <XpedentMark className="absolute top-[7%] right-[3.5%] w-[7%]" />
            <div className="absolute inset-y-0 left-0 w-[41%] flex flex-col justify-center pl-[5%]">
              <Copy p={p} />
            </div>
          </div>

          {/* Mobile: product crop on top, copy below on the same colour */}
          <div className="md:hidden">
            <div className="relative" style={{ aspectRatio: '4 / 3' }}>
              <XpedentLoop
                slug={p.slug}
                alt={`${p.name} של Xpedent — ${p.cat}`}
                eager={i === 0}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: '100% 50%' }}
              />
              <XpedentMark className="absolute top-4 left-4 w-16" />
            </div>
            <div className="px-6 pt-2 pb-8">
              <Copy p={p} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
