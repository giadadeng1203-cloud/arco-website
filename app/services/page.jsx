'use client';

import Link from 'next/link';
import { useLang } from '@/components/LanguageContext';

export default function ServicesPage() {
  const { t, lang } = useLang();
  const display = lang === 'zh' ? 'font-zh' : 'font-display';
  return (
    <>
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12">
          <p className="label mb-6">{t.services.label}</p>
          <h1 className={`${display} text-4xl md:text-5xl text-deep-brown max-w-3xl leading-tight`}>
            {t.services.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mid-brown leading-relaxed">
            {t.services.intro}
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pb-24 space-y-20">
          <Service num="01" title={t.services.s1Title} desc={t.services.s1Desc} display={display} />
          <Service num="02" title={t.services.s2Title} desc={t.services.s2Desc} display={display} />
          <Service num="03" title={t.services.s3Title} desc={t.services.s3Desc} display={display} />
        </div>
      </section>

      <section className="bg-light-tan">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className={`${display} text-2xl md:text-3xl text-deep-brown max-w-xl`}>
            {t.services.enquire}
          </h2>
          <Link href="/contact" className="btn-outline">
            {t.home.cta}
          </Link>
        </div>
      </section>
    </>
  );
}

function Service({ num, title, desc, display }) {
  return (
    <div className="grid md:grid-cols-12 gap-8">
      <div className="md:col-span-3">
        <p className="font-ui text-xs tracking-[0.22em] text-gold mb-3">{num}</p>
        <span className="divider-gold mt-2" />
      </div>
      <div className="md:col-span-9">
        <h3 className={`${display} text-2xl md:text-3xl text-deep-brown mb-5`}>{title}</h3>
        <p className="text-mid-brown text-lg leading-relaxed max-w-2xl">{desc}</p>
      </div>
    </div>
  );
}
