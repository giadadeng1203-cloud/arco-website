'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/translations';

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: translations.en });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('arco-lang') : null;
    if (stored === 'en' || stored === 'zh') {
      setLangState(stored);
    } else if (typeof navigator !== 'undefined') {
      const browser = navigator.language || '';
      if (browser.toLowerCase().startsWith('zh')) setLangState('zh');
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    }
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    if (typeof window !== 'undefined') localStorage.setItem('arco-lang', l);
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
