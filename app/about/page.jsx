'use client';

import { useLang } from '@/components/LanguageContext';

export default function AboutPage() {
  const { t, lang } = useLang();
  const display = lang === 'zh' ? 'font-zh' : 'font-display';
  return (
    <>
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12">
          <p className="label mb-6">{t.about.label}</p>
          <h1 className={`${display} text-4xl md:text-5xl text-deep-brown max-w-3xl leading-tight`}>
            {t.about.title}
          </h1>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 pb-20 space-y-16">
          <Block h={t.about.nameH} body={t.about.nameBody} display={display} />
          <Block h={t.about.missionH} body={t.about.missionBody} display={display} />
          <Block h={t.about.visionH} body={t.about.visionBody} display={display} />
        </div>
      </section>

      <section className="bg-light-tan">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-20">
          <p className="label mb-6">{t.about.founderH}</p>
          <h2 className={`${display} text-3xl text-deep-brown mb-6`}>Giada Deng</h2>
          <p className="text-mid-brown text-lg leading-relaxed">{t.about.founderBody}</p>
        </div>
      </section>
    </>
  );
}

function Block({ h, body, display }) {
  return (
    <div>
      <p className="label mb-4">{h}</p>
      <span className="divider-gold mb-6" />
      <p className={`${display === 'font-zh' ? 'font-zh' : ''} text-mid-brown text-lg leading-relaxed`}>
        {body}
      </p>
    </div>
  );
}
