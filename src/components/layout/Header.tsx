'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Wrench, Menu, X, UserRound } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { NAV_CATEGORIES, MEDICAL_NAV_CATEGORIES, CATALOG_GROUPS } from '@/lib/utils';

// Leading nav entries: the whole catalog, then the two equipment groups.
// A group link (ציוד דנטלי / ציוד רפואי) is hidden on the other side; nav categories that
// have nothing for a side are hidden there too (data-side-only + the rule in globals.css).
const CATALOG_ENTRY_LINKS: { href: string; label: string; only?: string; nav?: string }[] = [
  { href: '/catalog', label: 'כל המוצרים' },
  // once a side is chosen "כל המוצרים" is that side's catalogue and the switch crosses over,
  // so the two group links only show before a choice (data-side-only="none")
  ...CATALOG_GROUPS.map((g) => ({ href: g.href, label: g.label, only: 'none', nav: 'dental' })),
];
// Both menus are rendered; globals.css shows the one for the visitor's side (data-nav).
const MENU_CATEGORIES = [
  ...NAV_CATEGORIES.map((c) => ({ slug: c.slug, label: c.label, nav: 'dental' })),
  ...MEDICAL_NAV_CATEGORIES.map((c) => ({ slug: c.slug, label: c.label, nav: 'medical' })),
];
import CartButton from '@/components/cart/CartButton';
import SideSwitch from '@/components/layout/SideSwitch';
import HomeLink from '@/components/layout/HomeLink';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e8ecf0',
        boxShadow: scrolled ? '0 2px 12px rgba(26,43,74,0.08)' : 'none',
      }}
    >
      {/* Main header row */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-14 lg:h-16 relative flex items-center gap-1 max-[359px]:gap-0 sm:gap-4 overflow-hidden">

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 transition-colors rounded-lg flex-shrink-0"
          style={{ color: '#4a5568' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="תפריט"
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#1a2b4a'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#4a5568'; }}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Search */}
        <div className="flex-1 max-w-[120px] sm:max-w-xs hidden sm:block">
          <form action="/catalog" method="get" className="relative">
            <input
              type="search"
              name="q"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="חיפוש מוצר, דגם או מק״ט"
              dir="rtl"
              className="w-full rounded-lg py-2 pr-4 pl-9 text-sm transition-all duration-200"
              style={{
                background: searchFocused ? '#fff' : '#f8f9fb',
                border: searchFocused ? '1px solid rgba(30,144,255,0.6)' : '1px solid #e8ecf0',
                color: '#1a2b4a',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              className="absolute left-2 top-1/2 -translate-y-1/2 transition-colors"
              aria-label="חפש"
              style={{ color: '#9ba3af' }}
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Logo — on phones it is pinned to the exact centre of the bar; the icons split around it
            (menu · cart · account on one side, WhatsApp · Instagram on the other). */}
        <div className="max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2 sm:flex-1 flex justify-center">
          <HomeLink aria-label="DES - דף הבית">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/des_logo.png"
              alt="DES"
              className="block h-11 lg:h-[52px] max-[359px]:h-10 w-auto max-w-none object-contain"
            />
          </HomeLink>
        </div>

        {/* Actions */}
        <div className="max-sm:contents flex items-center gap-2 flex-shrink-0">
          {/* Cart */}
          <CartButton />

          {/* Account */}
          <Link href="/account" aria-label="האזור האישי" title="האזור האישי" className="p-2 rounded-lg transition-all duration-150" style={{ color: '#1a2b4a' }}>
            <UserRound className="w-5 h-5" />
          </Link>

          {/* WhatsApp */}
          <a
            href="https://wa.me/972548818681"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="max-sm:ms-auto p-2 rounded-lg transition-all duration-150"
            style={{ color: '#25d366' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'rgba(37,211,102,0.1)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '';
            }}
          >
            <WhatsAppIcon size={20} className="w-5 h-5" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/des_medical_and_dental/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 rounded-lg transition-all duration-150"
            style={{ color: '#E1306C' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'rgba(225,48,108,0.1)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '';
            }}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          {/* Repair pickup CTA */}
          <Link
            href="/repairs"
            className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg transition-all duration-150 whitespace-nowrap"
            style={{
              background: '#1a2b4a',
              color: '#ffffff',
              border: '1px solid #1a2b4a',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#1e90ff';
              el.style.borderColor = '#1e90ff';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#1a2b4a';
              el.style.borderColor = '#1a2b4a';
            }}
          >
            <Wrench className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{'תיקונים ושירות'}</span>
          </Link>
        </div>
      </div>

      {/* Phones & tablets: the side switch and the search stay on screen, under the logo row */}
      <div className="lg:hidden flex items-center gap-2 px-3 pb-2.5" data-testid="mobile-subbar">
        <SideSwitch onNavigate={() => setMenuOpen(false)} />
        <form action="/catalog" method="get" className="relative flex-1 min-w-0">
          <input
            type="search"
            name="q"
            placeholder="חיפוש בקטלוג"
            aria-label="חיפוש בקטלוג"
            dir="rtl"
            className="w-full rounded-full py-2 pr-4 pl-10 text-sm bg-[#f3f6f9] border border-[#dfe5ee] text-[#10203a] focus:outline-none focus:border-[#1e90ff] focus:bg-white"
          />
          <button type="submit" aria-label="חיפוש" className="absolute left-1 top-1/2 -translate-y-1/2 p-2 text-[#5b6677]">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Category nav bar */}
      <nav
        className="hidden lg:block"
        style={{ borderTop: '1px solid #e8ecf0' }}
        aria-label="קטגוריות"
      >
        {/* one row, always: when the items do not fit, the row scrolls sideways instead of wrapping */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
          <ul className="strip !gap-0 items-center min-[1360px]:justify-center">
            <li className="ml-3">
              <SideSwitch />
            </li>
            {CATALOG_ENTRY_LINKS.map((l, i) => (
              <li
                key={l.href}
                data-side-only={l.only} data-nav={l.nav}
                className={i === CATALOG_ENTRY_LINKS.length - 1 ? 'ml-2 pl-2' : ''}
                style={i === CATALOG_ENTRY_LINKS.length - 1 ? { borderLeft: '1px solid #e8ecf0' } : undefined}
              >
                <Link
                  href={l.href}
                  className="block text-sm px-2.5 py-3 whitespace-nowrap transition-all duration-150 relative group"
                  style={{ color: '#1a2b4a', fontWeight: 700 }}
                >
                  {l.label}
                  <span
                    className="absolute bottom-0 right-0 left-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ background: '#1e90ff' }}
                  />
                </Link>
              </li>
            ))}
            {MENU_CATEGORIES.map((cat) => (
              <li key={cat.slug} data-nav={cat.nav}>
                <Link
                  href={`/catalog?category=${cat.slug}`}
                  className="block text-sm px-2.5 py-3 whitespace-nowrap transition-all duration-150 relative group"
                  style={{ color: '#4a5568', fontWeight: 500 }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = '#1a2b4a';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = '#4a5568';
                  }}
                >
                  {cat.label}
                  {/* Underline indicator */}
                  <span
                    className="absolute bottom-0 right-0 left-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ background: '#1e90ff' }}
                  />
                </Link>
              </li>
            ))}
            <li className="hidden min-[1400px]:block mr-2 pr-2" style={{ borderRight: '1px solid #e8ecf0' }}>
              <Link
                href="/repairs"
                className="flex items-center gap-1.5 text-sm px-2.5 py-3 whitespace-nowrap transition-colors duration-150 relative group"
                style={{ color: '#1e90ff', fontWeight: 600 }}
              >
                <Wrench className="w-4 h-4 flex-shrink-0" />
                {'תיקונים ושירות'}
                <span
                  className="absolute bottom-0 right-0 left-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  style={{ background: '#1e90ff' }}
                />
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden"
          style={{ background: '#fff', borderTop: '1px solid #e8ecf0' }}
        >
          <ul className="py-1">
            {CATALOG_ENTRY_LINKS.map((l) => (
              <li key={l.href} data-side-only={l.only} data-nav={l.nav}>
                <Link
                  href={l.href}
                  className="block px-4 py-3 text-sm font-bold transition-colors"
                  style={{ color: '#1a2b4a', borderBottom: '1px solid #f4f6f8' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {MENU_CATEGORIES.map((cat) => (
              <li key={cat.slug} data-nav={cat.nav}>
                <Link
                  href={`/catalog?category=${cat.slug}`}
                  className="block px-4 py-3 text-sm font-medium transition-colors"
                  style={{ color: '#4a5568', borderBottom: '1px solid #f4f6f8' }}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#1a2b4a'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#4a5568'; }}
                >
                  {cat.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/repairs"
                className="flex items-center gap-2 px-4 py-3.5 text-sm font-semibold"
                style={{ color: '#1e90ff' }}
                onClick={() => setMenuOpen(false)}
              >
                <Wrench className="w-4 h-4" />
                <span>{'איסוף מכשיר לתיקון'}</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
