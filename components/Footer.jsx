'use client';

import { useLang } from './LanguageContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-deep-brown text-cream mt-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3">
          <img src="/logo-light-text.png" alt="Arco Consultancy" className="h-8 w-auto" />
          <p className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-warm-tan">
            {t.footer.cities}
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-2 text-sm">
          <a href="mailto:info@arcohk.com" className="text-cream hover:text-gold transition-colors">
            info@arcohk.com
          </a>
          <span className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-warm-tan">
            {t.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
