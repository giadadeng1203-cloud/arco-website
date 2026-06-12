'use client';

import { useLang } from '@/components/LanguageContext';

export default function ClientsPage() {
  const { t, lang } = useLang();
  const display = lang === 'zh' ? 'font-zh' : 'font-display';
  const clients = [
    { cat: t.clients.c1Cat, region: t.clients.c1Region, outcome: t.clients.c1Outcome },
    { cat: t.clients.c2Cat, region: t.clients.c2Region, outcome: t.clients.c2Outcome },
    { cat: t.clients.c3Cat, region: t.clients.c3Region, outcome: t.clients.c3Outcome },
  ];
  return (
    <>
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12">
          <p className="label mb-6">{t.clients.label}</p>
          <h1 className={`${display} text-4xl md:text-5xl text-deep-brown max-w-3xl leading-tight`}>
            {t.clients.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mid-brown leading-relaxed">
            {t.clients.intro}
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pb-24">
          <div className="grid md:grid-cols-3 gap-8">
            {clients.map((c, i) => (
              <article key={i} className="bg-light-tan p-8 gold-border-l">
                <p className="font-ui text-xs tracking-[0.22em] text-gold mb-3">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${display} text-2xl text-deep-brown mb-2`}>{c.cat}</h3>
                <p className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-mid-brown mb-5">
                  {c.region}
                </p>
                <p className="text-mid-brown leading-relaxed">{c.outcome}</p>
              </article>
            ))}
          </div>
          <p className="mt-16 text-sm text-warm-tan italic">{t.clients.placeholder}</p>
        </div>
      </section>
    </>
  );
}
