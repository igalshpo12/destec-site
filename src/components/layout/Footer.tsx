'use client';
import Link from 'next/link';
import { MEDICAL_NAV_CATEGORIES } from '@/lib/utils';
import HomeLink from '@/components/layout/HomeLink';
import CookieSettingsButton from '@/components/analytics/CookieSettingsButton';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const CATEGORIES = [
  { label: 'מקדחים',             slug: 'drills',        nav: 'dental' },
  { label: 'ליטוש וגימור',       slug: 'polishing',     nav: 'dental' },
  { label: 'טורבינות וזוויתנים', slug: 'handpieces',    nav: 'dental' },
  { label: 'כירורגיה והשתלות',   slug: 'surgery',       nav: 'dental' },
  { label: 'מנועים',             slug: 'motors',        nav: 'dental' },
  { label: 'סטריליזציה',         slug: 'sterilization', nav: 'dental' },
  // the medical side's own list (globals.css shows one of the two — data-nav)
  ...MEDICAL_NAV_CATEGORIES.map((c) => ({ label: c.label, slug: c.slug, nav: 'medical' })),
];

const SERVICES = [
  { label: 'קטלוג מוצרים',      href: '/catalog'              },
  { label: 'צור קשר',            href: '/contact'              },
  { label: 'איסוף לתיקון',       href: '/repairs'},
  { label: 'אודות DES',          href: '/#about'               },
  { label: 'הצהרת נגישות',       href: '/accessibility'        },
  { label: 'מדיניות פרטיות',     href: '/privacy'              },
  { label: 'תקנון האתר',         href: '/terms'                },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      style={{ background: '#070e1a' }}
      className="relative overflow-hidden"
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(30,144,255,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">

          {/* Column 1: Brand */}
          <div>
            {/* Logo */}
            <HomeLink className="inline-flex items-center gap-3 mb-5 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/des_logo.png"
                alt="DES"
                style={{
                  height: '48px',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </HomeLink>

            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: 'rgba(255,255,255,0.45)' }}
            >
              יבואן מורשה ומפיץ רשמי של ציוד דנטלי ורפואי מהמותגים המובילים בעולם.
              ISO 9001 · רישיון אמ&quot;ר.
            </p>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/972548818681"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#128c7e', color: '#fff' }}
            >
              <WhatsAppIcon />
              WhatsApp
            </a>

            <p className="text-xs mt-5" style={{ color: 'rgba(255,255,255,0.2)' }}>
              ע&quot;מ 310737085
            </p>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h3
              className="text-xs font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              קטגוריות
            </h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug} data-nav={cat.nav}>
                  <Link
                    href={`/catalog?category=${cat.slug}`}
                    className="text-sm transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3
              className="text-xs font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              שירותים
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((svc) => (
                <li key={svc.href}>
                  {svc.href.startsWith('/#') ? (
                  <HomeLink
                    hash={svc.href.slice(1)}
                    className="text-sm transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                  >
                    {svc.label}
                  </HomeLink>
                  ) : (
                  <Link
                    href={svc.href}
                    className="text-sm transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                  >
                    {svc.label}
                  </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Cert mini-badges */}
            <div className="mt-6 space-y-2">
              {[
                { label: 'ISO 9001 מוסמך', color: '#1e90ff' },
                { label: 'רישיון אמ"ר', color: '#22c55e' },
                { label: 'יבואן מורשה', color: '#f59e0b' },
              ].map((cert) => (
                <div key={cert.label} className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: cert.color }}
                  />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {cert.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3
              className="text-xs font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              פרטי קשר
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-[#1e90ff] mt-0.5 flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  רח&apos; מסריק 23, בת ים
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#1e90ff] flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </span>
                <a
                  href="tel:035081868"
                  className="text-sm transition-colors"
                  dir="ltr"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  03-5081868
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#1e90ff] flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </span>
                <a
                  href="mailto:info@destec.co.il"
                  className="text-sm transition-colors"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  info@destec.co.il
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#25d366] flex-shrink-0">
                  <WhatsAppIcon />
                </span>
                <a
                  href="https://wa.me/972548818681"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#25d366'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  054-8818681
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
            &copy; {new Date().getFullYear()} DES שירותי ציוד רפואי ודנטלי. כל הזכויות שמורות.
          </span>
          <div className="flex items-center gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            <Link href="/privacy" className="hover:text-white transition-colors">מדיניות פרטיות</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-white transition-colors">תקנון</Link>
            <span>·</span>
            <CookieSettingsButton className="hover:text-white transition-colors" />
            <span>·</span>
            <span dir="ltr">destec.co.il</span>
            <span>·</span>
            <span dir="ltr" style={{ letterSpacing: '0.04em' }}>
              Made by <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>HubTypus</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
