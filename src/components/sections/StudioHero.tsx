'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Search } from 'lucide-react';
import s from './studio.module.css';
import type { Side } from '@/lib/side';

type Slide = {
  key: string;
  /** which home pages show this slide */
  sides: Side[];
  tab: string;
  img?: string;
  video?: string;
  poster?: string;
  alt: string;
  kicker: string;
  title: [string, string];
  lede: string;
  primary: { href: string; label: string };
  /** optional second button, shown right beside the primary one */
  search?: { href: string; label: string };
  secondary: { href: string; label: string };
  waText: string;
  shrink?: boolean;
};

const ALL_SLIDES: Slide[] = [
  {
    key: 'lab',
    sides: ['dental'],
    tab: 'מעבדת שירות',
    video: '/videos/repair-explainer.mp4',
    poster: '/videos/repair-explainer-poster.jpg',
    alt: 'מעבדת השירות של DES',
    kicker: 'שירות ומעבדה · ישראל',
    title: ['תיקון במעבדה שלנו', 'בבת ים.'],
    lede: 'טכנאים מוסמכים, הצעת מחיר לפני כל תיקון ודוח בדיקה לכל ידית. איסוף מהמרפאה והחזרה תוך ימים.',
    primary: { href: '/repairs#form', label: 'פתיחת קריאת שירות' },
    search: { href: '/catalog', label: 'חיפוש ציוד' },
    secondary: { href: '/catalog?manufacturer=JINME', label: 'לכל מוצרי Jinme' },
    waText: 'שלום, אשמח לתאם איסוף ציוד לתיקון',
  },
  {
    key: 'nouvag',
    sides: ['medical'],
    tab: 'NOUVAG',
    img: '/studio/vacuson-dark.webp',
    alt: 'NOUVAG Vacuson 60 LP',
    kicker: 'NOUVAG · שוויץ',
    title: ['Vacuson 60 LP.', 'שאיבה כירורגית, מתחת ל‑55 dB.'],
    lede: '60 ליטר לדקה, 65 kPa, שני מכלי איסוף. מופץ בישראל באופן בלעדי על ידי DES.',
    primary: { href: '/catalog/240257ad-fab8-462d-8560-ed23aaafe0f8', label: 'לעמוד המוצר' },
    secondary: { href: '/catalog?manufacturer=NOUVAG', label: 'למערכות NOUVAG' },
    waText: 'שלום, אשמח לפרטים על NOUVAG Vacuson 60 LP',
  },
  {
    key: 'surtron',
    sides: ['dental', 'medical'],
    tab: 'LED SpA',
    img: '/studio/surtron-dark.webp',
    alt: 'LED Surtron 300 HP',
    kicker: 'LED SpA · איטליה',
    title: ['Surtron 300 HP.', 'חיתוך, קרישה ובייפולר.'],
    lede: 'יחידת אלקטרוכירורגיה בהספק גבוה לכירורגיה אוראלית, פריודונטיה ורפואה כללית.',
    primary: { href: '/catalog/44fa86ba-9998-4ffd-a8b8-50a45ca7cc50', label: 'לעמוד המוצר' },
    secondary: { href: '/catalog?category=med-electro', label: 'לאלקטרוכירורגיה' },
    waText: 'שלום, אשמח לפרטים על LED Surtron 300 HP',
    shrink: true,
  },
];

const INTERVAL = 6500;

export default function StudioHero({ side }: { side?: Side }) {
  const SLIDES = side ? ALL_SLIDES.filter((sl) => sl.sides.includes(side)) : ALL_SLIDES;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, i, SLIDES.length]);

  return (
    <section
      dir="rtl"
      className={`${s.stage} ${s.hero}`}
      aria-label="מוצרים נבחרים"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((sl, k) => (
        <div
          key={sl.key}
          className={`${s.slide} ${k === i ? s.on : ''} ${sl.shrink ? s.shrink : ''} ${sl.video ? s.video : ''}`}
          aria-hidden={k !== i}
        >
          <div className={`${s.pic} absolute inset-0 max-[860px]:relative`}>
            {sl.video ? (
              <video
                src={sl.video}
                poster={sl.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={sl.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <>
                <Image
                  src={sl.img!}
                  alt={sl.alt}
                  fill
                  priority={k === 0}
                  quality={90}
                  sizes="100vw"
                />
              </>
            )}
          </div>
          <div className={s.copy}>
            <div className="mx-auto w-full max-w-[1280px] px-5 flex flex-col items-start gap-5">
              <div className="text-[12.5px] font-medium tracking-[0.2em] uppercase text-[#b7c3dd]">{sl.kicker}</div>
              {k === 0 ? (
                <h1 className={s.title}>{sl.title[0]}<br />{sl.title[1]}</h1>
              ) : (
                <h2 className={s.title}>{sl.title[0]}<br />{sl.title[1]}</h2>
              )}
              <p className="text-[17px] md:text-lg leading-relaxed text-[#c3cce0]">{sl.lede}</p>
              <div className={`${s.ctas} flex flex-wrap items-center gap-3 max-[860px]:flex-col max-[860px]:items-stretch max-[860px]:w-full`}>
                <Link
                  href={sl.primary.href}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-des-blue text-white font-medium hover:bg-[#1273d6] transition-colors"
                >
                  {sl.primary.label}
                </Link>
                {sl.search && (
                  <Link
                    href={sl.search.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-white text-[#0a1626] font-medium hover:bg-[#e6edf7] transition-colors"
                  >
                    <Search className="w-[18px] h-[18px]" aria-hidden />
                    {sl.search.label}
                  </Link>
                )}
                <a
                  href={`https://wa.me/972548818681?text=${encodeURIComponent(sl.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded border border-white/30 text-white font-medium hover:border-white transition-colors"
                >
                  <MessageCircle className="w-[18px] h-[18px]" aria-hidden />
                  וואטסאפ
                </a>
                <Link href={sl.secondary.href} className="font-medium border-b border-white/40 pb-0.5 hover:border-white max-[860px]:self-start">
                  {sl.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-7 inset-x-0 z-10" role="tablist" aria-label="יצרנים">
        {/* desktop: bottom-left, clear of the video's own captions (bottom right) */}
        <div className="mx-auto max-w-[1280px] px-5 flex gap-2 flex-wrap min-[861px]:max-w-none min-[861px]:px-[clamp(20px,3vw,56px)] min-[861px]:justify-end">
          {SLIDES.map((sl, k) => (
            <button
              key={sl.key}
              role="tab"
              aria-selected={k === i}
              className={`${s.tab} ${k === i ? s.on : ''}`}
              onClick={() => setI(k)}
            >
              {sl.tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
