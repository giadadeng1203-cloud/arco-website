'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLang } from './LanguageContext';
import LangToggle from './LangToggle';

export default function Nav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/clients', label: t.nav.clients },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="border-b border-warm-tan/40 bg-cream sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-cream/90">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Arco Consultancy">
          <img src="/logo-dark-text.png" alt="Arco Consultancy" className="h-9 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-ui text-[0.72rem] tracking-[0.22em] uppercase text-deep-brown">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-gold transition-colors">
              {l.label}
            </Link>
          ))}
          <span className="w-px h-4 bg-warm-tan/60" />
          <LangToggle />
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden font-ui text-xs tracking-[0.22em] uppercase text-deep-brown"
          aria-label="Menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-warm-tan/40 bg-cream">
          <div className="px-6 py-6 flex flex-col gap-5 font-ui text-[0.72rem] tracking-[0.22em] uppercase text-deep-brown">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="pt-2"><LangToggle /></div>
          </div>
        </div>
      )}
    </header>
  );
}
