'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Side } from '@/lib/side';

type Slide = {
  key: string;
  sides: Side[];
  /** background of the whole slide — matches the photo's own background so the photo has no visible box */
  bg: string;
  dark?: boolean;
  kicker: string;
  title: string;
  text: string;
  cta: { href: string; label: string };
  more?: { href: string; label: string };
  img?: { src: string; alt: string };
  /** shown in place of a photo */
  steps?: string[];
};

const SLIDES: Slide[] = [
  {
    key: 'aj25',
    sides: ['dental'],
    bg: '#ffffff',
    kicker: 'AJAX · יחידות טיפול',
    title: 'AJAX AJ25',
    text: 'מסך מגע 7 אינץ׳ עם זיכרון מצבים לכל רופא, חיטוי קווי מים אוטומטי בלחיצת כפתור וכיסא לעומס של 180 ק״ג.',
    cta: { href: '/catalog/a8d32c03-6f00-4e7d-84af-bc0da90e5843', label: 'לעמוד המוצר' },
    more: { href: '/catalog?manufacturer=AJAX', label: 'לכל יחידות AJAX' },
    img: { src: '/real/ajax-aj25.webp', alt: 'יחידת טיפול דנטלית AJAX AJ25' },
  },
  {
    key: 'lab',
    sides: ['dental', 'medical'],
    bg: '#1a2b4a',
    dark: true,
    kicker: 'מעבדת השירות של DES · בת ים',
    title: 'תיקון, כיול ואחריות במעבדה שלנו',
    text: 'הצעת מחיר לפני כל תיקון, ודוח בדיקה לכל מכשיר שחוזר אליכם.',
    cta: { href: '/repairs#form', label: 'פתיחת קריאת שירות' },
    more: { href: '/repairs', label: 'כך עובד התיקון' },
    steps: ['איסוף מהמרפאה או משלוח למעבדה', 'אבחון והצעת מחיר לפני התיקון', 'בדיקת ביצועים ואחריות על התיקון'],
  },
  {
    key: 'vacuson',
    sides: ['medical'],
    bg: '#eff1f3',
    kicker: 'NOUVAG · שווייץ',
    title: 'Vacuson 60 LP',
    text: 'מערכת שאיבה כירורגית: 60 ליטר לדקה, 65 kPa, שני מכלי איסוף ורעש מתחת ל-55 dB.',
    cta: { href: '/catalog/240257ad-fab8-462d-8560-ed23aaafe0f8', label: 'לעמוד המוצר' },
    more: { href: '/catalog?manufacturer=NOUVAG', label: 'לכל מוצרי NOUVAG' },
    img: { src: '/real/nouvag-vacuson-60.webp', alt: 'NOUVAG Vacuson 60 LP' },
  },
  {
    key: 'surtron',
    sides: ['medical'],
    bg: '#ffffff',
    kicker: 'LED SpA · איטליה',
    title: 'Surtron 300 HP',
    text: 'יחידת אלקטרוכירורגיה בהספק גבוה: חיתוך, קרישה ובייפולר.',
    cta: { href: '/catalog/44fa86ba-9998-4ffd-a8b8-50a45ca7cc50', label: 'לעמוד המוצר' },
    more: { href: '/catalog?category=med-electro', label: 'לכל האלקטרוכירורגיה' },
    img: { src: '/real/led-surtron-300hp.webp', alt: 'LED Surtron 300 HP' },
  },
];

/** Order per side: the side's own products first, the lab last on medical and second on dental. */
const ORDER: Record<Side, string[]> = {
  dental: ['aj25', 'lab'],
  medical: ['vacuson', 'surtron', 'lab'],
};

export default function HomeBanner({ side }: { side: Side }) {
  const slides = ORDER[side].map((k) => SLIDES.find((s) => s.key === k)!);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n, i]);

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section
      dir="rtl"
      aria-label="מבצעים ומוצרים נבחרים"
      aria-roledescription="carousel"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* all slides share one grid cell, so the banner is as tall as its tallest slide and nothing overlaps */}
      <div className="grid">
        {slides.map((s, k) => {
          const on = k === i;
          const Title = k === 0 ? 'h1' : 'h2';
          return (
            <div
              key={s.key}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              style={{ background: s.bg, visibility: on ? 'visible' : 'hidden' }}
            >
              <div className="mx-auto max-w-[1500px] px-4 sm:px-14 lg:px-20 pt-5 pb-6 md:pt-8 md:pb-32 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-center md:min-h-[440px]">
                <div className={`order-2 md:order-1 min-w-0 ${s.dark ? 'text-white' : 'text-[#0f1b2d]'}`}>
                  <p className={`text-[13px] font-semibold mb-2 ${s.dark ? 'text-[#9fc5ff]' : 'text-[#1668c7]'}`}>{s.kicker}</p>
                  <Title className="font-black leading-[1.1] tracking-[-0.01em] text-[28px] sm:text-[34px] lg:text-[44px] text-balance">{s.title}</Title>
                  <p className={`mt-3 text-[16px] lg:text-[18px] leading-relaxed max-w-[34em] ${s.dark ? 'text-white/85' : 'text-[#3b4658]'}`}>{s.text}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={s.cta.href}
                      tabIndex={on ? 0 : -1}
                      className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg bg-des-blue text-white font-semibold hover:bg-[#1273d6] transition-colors"
                    >
                      {s.cta.label}
                    </Link>
                    {s.more && (
                      <Link
                        href={s.more.href}
                        tabIndex={on ? 0 : -1}
                        className={`inline-flex items-center min-h-[44px] font-semibold underline underline-offset-4 ${s.dark ? 'text-white' : 'text-[#1668c7]'}`}
                      >
                        {s.more.label}
                      </Link>
                    )}
                  </div>
                </div>

                <div className="order-1 md:order-2 min-w-0">
                  {s.img ? (
                    <div className="relative h-[190px] sm:h-[240px] md:h-[330px]">
                      <Image src={s.img.src} alt={s.img.alt} fill priority={k === 0} sizes="(max-width: 767px) 100vw, 700px" className="object-contain" />
                    </div>
                  ) : (
                    s.steps && (
                      <ol className="grid gap-2.5 md:max-w-[460px] md:ms-auto">
                        {s.steps.map((step, x) => (
                          <li key={step} className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-white">
                            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white text-navy font-black">{x + 1}</span>
                            <span className="text-[15px] lg:text-[16px] font-medium">{step}</span>
                          </li>
                        ))}
                      </ol>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="השקופית הקודמת"
            className="hidden sm:flex absolute top-[150px] right-2 lg:right-5 h-12 w-10 items-center justify-center rounded-md bg-white/85 text-navy shadow border border-black/10 hover:bg-white"
          >
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="השקופית הבאה"
            className="hidden sm:flex absolute top-[150px] left-2 lg:left-5 h-12 w-10 items-center justify-center rounded-md bg-white/85 text-navy shadow border border-black/10 hover:bg-white"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <div className="md:hidden absolute bottom-1.5 inset-x-0 flex justify-center gap-1">
            {slides.map((s, k) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setI(k)}
                aria-label={`שקופית ${k + 1}: ${s.title}`}
                aria-current={k === i}
                className="h-6 w-6 flex items-center justify-center"
              >
                <span className={`block h-2 rounded-full transition-all ${k === i ? 'w-5 bg-des-blue' : 'w-2 bg-[#9aa7b8]'}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
