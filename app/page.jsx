'use client';

import Link from 'next/link';
import { useLang } from '@/components/LanguageContext';

export default function HomePage() {
  const { t, lang } = useLang();
  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-32">
          <p className="label mb-8">ARCO · {t.home.tagline}</p>
          <h1 className={`${lang === 'zh' ? 'font-zh' : 'font-display'} text-4xl md:text-6xl leading-[1.1] text-deep-brown max-w-4xl`}>
            {t.home.headline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-mid-brown leading-relaxed">
            {t.home.sub}
          </p>
          <div className="mt-12">
            <Link href="/contact" className="btn-primary">
              {t.home.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Intro strip — 3 pillars */}
      <section className="bg-light-tan">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-24">
          <p className="label mb-12">{t.home.pillarsLabel}</p>
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <Pillar num="01" title={t.home.pillar1Title} desc={t.home.pillar1Desc} />
            <Pillar num="02" title={t.home.pillar2Title} desc={t.home.pillar2Desc} />
            <Pillar num="03" title={t.home.pillar3Title} desc={t.home.pillar3Desc} />
          </div>
        </div>
      </section>

      {/* Keystone quote — dark section */}
      <section className="bg-deep-brown text-cream">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-28 text-center">
          <p className="label mb-10" style={{ color: 'var(--gold)' }}>{t.home.keystoneLabel}</p>
          <span className="divider-gold mx-auto mb-10" />
          <blockquote className={`${lang === 'zh' ? 'font-zh' : 'font-display'} text-2xl md:text-3xl italic leading-relaxed text-cream`}>
            {t.home.keystoneQuote}
          </blockquote>
          <div className="mt-12">
            <Link href="/about" className="font-ui text-[0.72rem] tracking-[0.22em] uppercase text-gold hover:text-cream transition-colors border-b border-gold pb-1">
              {t.home.keystoneLink} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Pillar({ num, title, desc }) {
  return (
    <div className="gold-border-l">
      <p className="font-ui text-xs tracking-[0.22em] text-gold mb-3">{num}</p>
      <h3 className="text-xl md:text-2xl mb-4 text-deep-brown">{title}</h3>
      <p className="text-mid-brown leading-relaxed">{desc}</p>
    </div>
  );
}
