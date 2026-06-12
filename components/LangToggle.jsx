'use client';

import { useLang } from './LanguageContext';

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="font-ui text-xs tracking-[0.22em] flex items-center gap-2">
      <button
        onClick={() => setLang('en')}
        className={lang === 'en' ? 'text-deep-brown' : 'text-warm-tan hover:text-deep-brown'}
        aria-label="English"
      >
        EN
      </button>
      <span className="text-warm-tan">/</span>
      <button
        onClick={() => setLang('zh')}
        className={lang === 'zh' ? 'text-deep-brown' : 'text-warm-tan hover:text-deep-brown'}
        aria-label="中文"
      >
        中
      </button>
    </div>
  );
}
