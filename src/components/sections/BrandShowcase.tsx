import Link from 'next/link';
import Image from 'next/image';
import s from './studio.module.css';

/**
 * Each card frames its render by the product itself, not by the photo's edges:
 * `box` is where the product sits inside the source file (fractions of its width/height).
 * That rectangle is fitted whole into the same padded area on every card and stood on the
 * same baseline, so nothing is cropped, stretched, mirrored or rotated — only scaled.
 */
type Brand = {
  name: string; kicker: string; sub: string; href: string;
  img: string; w: number; h: number;
  box: { x: number; y: number; w: number; h: number };
  /** transparent cutout: sits straight on the card, no backdrop to fade */
  cutout?: boolean;
};

const WHOLE = { x: 0, y: 0, w: 1, h: 1 };

const BRANDS: Brand[] = [
  { name: 'Jinme', kicker: 'Handpieces', sub: 'טורבינות, זוויתנים, מנועים', href: '/catalog?manufacturer=JINME',
    // jinme-15-dark.jpg with its backdrop and floor reflection removed (scripts/studio-cutout-jinme.mjs)
    img: '/studio/jinme-15-cutout.webp', w: 303, h: 1075, box: WHOLE, cutout: true },
  { name: 'NOUVAG', kicker: 'Surgery', sub: 'מנועים כירורגיים, שאיבה, ליפו', href: '/catalog?manufacturer=NOUVAG',
    img: '/studio/vacuson-dark.webp', w: 3200, h: 1792, box: { x: 0.185, y: 0.06, w: 0.385, h: 0.86 } },
  { name: 'LED SpA', kicker: 'Electrosurgery', sub: 'יחידות Surtron', href: '/catalog?manufacturer=SPA%20LED',
    img: '/studio/surtron-dark.webp', w: 3200, h: 1792, box: { x: 0.04, y: 0.285, w: 0.68, h: 0.44 } },
  { name: 'MK-dent', kicker: 'Turbines', sub: 'Prime, Classic, Eco Line', href: '/catalog?manufacturer=MK-DENT',
    // frame 03 of the 360° viewer set (upright, logo facing, not mirrored) without its
    // ground-shadow disc (scripts/studio-cutout-mkdent.mjs)
    img: '/studio/mk-dent-prime-cutout.webp', w: 153, h: 384, box: WHOLE, cutout: true },
];

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;

/**
 * Soft-edged window around the product: fully visible inside `box`, feathered to nothing
 * outside it (never past the file's own edge). This is what keeps the render's lit backdrop
 * from showing as a bright rectangle or glow around the product.
 */
function featherMask(box: Brand['box']) {
  const fx = box.w * 0.9;
  const fy = box.h * 0.3;
  // long, eased tail: 30% opacity at the half-way point of the feather
  const axis = (dir: string, start: number, size: number, f: number) => {
    const a = Math.max(0, start - f);
    const b = Math.min(1, start + size + f);
    return `linear-gradient(${dir}, transparent ${pct(a)}, rgba(0,0,0,.3) ${pct((a + start) / 2)}, #000 ${pct(start)}, #000 ${pct(start + size)}, rgba(0,0,0,.3) ${pct((start + size + b) / 2)}, transparent ${pct(b)})`;
  };
  return `${axis('to right', box.x, box.w, fx)}, ${axis('to bottom', box.y, box.h, fy)}`;
}


const kicker = 'text-[12.5px] font-medium tracking-[0.2em] uppercase text-[#8e9ab3]';
const h2 = 'font-black text-[clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-0.02em] text-balance';

export default function BrandShowcase() {
  return (
    <div dir="rtl" className="bg-[#070b14] text-[#eef2f8]">
      {/* brands */}
      <section className="py-[clamp(64px,8vw,110px)]" id="brands">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="flex flex-col gap-3 mb-10">
            <div className={kicker}>יבואן ומפיץ מורשה · משרד הבריאות</div>
            <h2 className={h2}>היצרנים שאנחנו מייצגים.</h2>
          </div>
          <div className="strip-mobile grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {BRANDS.map((b) => (
              <Link key={b.name} href={b.href} className={s.card} aria-label={`${b.name} – ${b.sub}`}>
                <div className={s.art}>
                  <div
                    className={s.frame}
                    style={{ ['--ar' as string]: String((b.box.w * b.w) / (b.box.h * b.h)) }}
                  >
                    <Image
                      src={b.img}
                      alt=""
                      width={b.w}
                      height={b.h}
                      sizes="(max-width: 639px) 160vw, (max-width: 767px) 100vw, 60vw"
                      style={{
                        width: pct(1 / b.box.w),
                        height: pct(1 / b.box.h),
                        left: pct(-b.box.x / b.box.w),
                        top: pct(-b.box.y / b.box.h),
                        ...(b.cutout ? {} : { maskImage: featherMask(b.box), WebkitMaskImage: featherMask(b.box) }),
                      }}
                    />
                  </div>
                </div>
                <div className={`${s.cap} flex flex-col gap-1`}>
                  <div className="text-[11.5px] font-medium tracking-[0.2em] uppercase text-[#aab6cf]">{b.kicker}</div>
                  <b className="text-[19px] font-bold">{b.name}</b>
                  <small className="text-[13px] text-[#8e9ab3]">{b.sub}</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* family band */}
      <section className="relative bg-[#05080f] overflow-hidden">
        <div className="relative z-10 flex flex-col items-start text-right md:items-center md:text-center gap-3.5 px-5 pt-[clamp(56px,8vw,110px)] pb-6 md:pb-0 md:-mb-[6vw]">
          <div className="text-[12.5px] font-medium tracking-[0.2em] uppercase text-[#b7c3dd]">ידיות מכל היצרנים · מעבדה אחת</div>
          <h2 className="font-black text-[clamp(28px,4.2vw,54px)] leading-[1.05] tracking-[-0.02em] text-balance">
            כל ידית שיוצאת מכאן נבדקה בלחץ, בסל״ד וברעש.
          </h2>
          <p className="text-lg text-[#c3cce0] max-w-[40em]">Jinme, MK-dent ו‑NOUVAG. תיקון, כיול וחלקים מקוריים, בישראל.</p>
        </div>
        <Image
          src="/studio/family.jpg"
          alt="ידיות של Jinme, MK-dent ו-NOUVAG"
          width={2400}
          height={1018}
          sizes="100vw"
          className="w-full h-auto min-h-[320px] md:min-h-[420px] object-cover object-[50%_70%]"
        />
      </section>

    </div>
  );
}
