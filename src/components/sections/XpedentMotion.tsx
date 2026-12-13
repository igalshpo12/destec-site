'use client';

import { useEffect, useRef, useState } from 'react';
import { Rotate3d, X } from 'lucide-react';

const motionAllowed = () =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !document.documentElement.classList.contains('a11y-no-anim');

/**
 * Silent product loop. The poster (same frame as the clip's first) paints immediately;
 * the clip is fetched and played only while the panel is on screen, and never when the
 * visitor asked for reduced motion (OS setting or the site's accessibility widget).
 */
export function XpedentLoop({
  slug, alt, className, style, eager = false,
}: { slug: string; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && motionAllowed()) {
          if (!v.src) v.src = `/xpedent/${slug}.mp4`;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [slug]);

  return (
    <video
      ref={ref}
      poster={`/xpedent/${slug}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      className={className}
      style={style}
      {...(eager ? { fetchPriority: 'high' as const } : {})}
    />
  );
}

/** "360°" button + on-demand viewer. Nothing 3D is downloaded until the button is pressed. */
export function Xpedent360({ slug, name, accent }: { slug: string; name: string; accent: string }) {
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Esc pressed while focus is inside the viewer iframe arrives as a message
  useEffect(() => {
    if (!open) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data === 'xpedent-360-close') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors hover:bg-white"
        style={{ color: '#15161c', border: `1.5px solid ${accent}`, background: 'rgba(255,255,255,0.6)' }}
        aria-haspopup="dialog"
      >
        <Rotate3d size={16} aria-hidden="true" style={{ color: accent }} />
        <span dir="ltr">360°</span>
      </button>

      <dialog
        ref={dlg}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}
        aria-label={`${name} — תצוגת 360°`}
        className="p-0 bg-transparent backdrop:bg-[rgba(13,25,41,0.55)] backdrop:backdrop-blur-sm m-auto"
        style={{ width: 'min(92vw, 980px)', maxWidth: 'none', maxHeight: 'none' }}
      >
        <div className="relative overflow-hidden rounded-3xl bg-white" style={{ boxShadow: '0 30px 80px rgba(13,25,41,0.35)' }}>
          <div dir="rtl" className="flex items-center justify-between gap-4 px-5 py-3" style={{ borderBottom: '1px solid #eceef2' }}>
            <p className="font-black text-lg" style={{ color: '#15161c' }}>
              <span dir="ltr">{name}</span>
              <span className="font-medium text-sm mr-3" style={{ color: '#5b6170' }}>תצוגת 360°</span>
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="סגירה"
              className="rounded-full p-2 transition-colors hover:bg-gray-100"
              style={{ color: '#1a2b4a' }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {open && (
            <iframe
              src={`/xpedent/360/index.html?p=${slug}`}
              title={`${name} — תצוגת 360°`}
              className="block w-full"
              style={{ height: 'min(68vh, 620px, 105vw)', border: 0 }}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
