'use client';

import { useLang } from '@/components/LanguageContext';

export default function ContactPage() {
  const { t, lang } = useLang();
  const display = lang === 'zh' ? 'font-zh' : 'font-display';
  return (
    <>
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12">
          <p className="label mb-6">{t.contact.label}</p>
          <h1 className={`${display} text-4xl md:text-5xl text-deep-brown max-w-3xl leading-tight`}>
            {t.contact.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mid-brown leading-relaxed">
            {t.contact.intro}
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pb-28 grid md:grid-cols-12 gap-16">
          {/* Form — replace FORMSPREE_ID with real endpoint */}
          <form
            action="https://formspree.io/f/FORMSPREE_ID"
            method="POST"
            className="md:col-span-7 space-y-6"
          >
            <Field name="name" label={t.contact.name} />
            <Field name="email" label={t.contact.email} type="email" />
            <Field name="message" label={t.contact.message} textarea />
            <button type="submit" className="btn-primary">
              {t.contact.send}
            </button>
          </form>

          {/* Direct info */}
          <aside className="md:col-span-5 space-y-10">
            <div>
              <p className="label mb-4">{t.contact.directH}</p>
              <span className="divider-gold mb-5" />
              <ul className="space-y-3 text-mid-brown">
                <li>
                  <span className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-gold mr-3">Email</span>
                  <a href="mailto:info@arcohk.com" className="link-gold">info@arcohk.com</a>
                </li>
                <li>
                  <span className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-gold mr-3">Tel</span>
                  +852 9822 7624
                </li>
                <li>
                  <span className="font-ui text-[0.7rem] tracking-[0.22em] uppercase text-gold mr-3">WeChat</span>
                  13265184395
                </li>
              </ul>
            </div>
            <div>
              <p className="label mb-4">{t.contact.citiesH}</p>
              <span className="divider-gold mb-5" />
              <p className="text-mid-brown">{t.contact.cities}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ name, label, type = 'text', textarea = false }) {
  const base =
    'w-full bg-light-tan border-b-2 border-warm-tan focus:border-gold outline-none px-4 py-3 text-deep-brown placeholder-warm-tan transition-colors';
  return (
    <label className="block">
      <span className="label block mb-2">{label}</span>
      {textarea ? (
        <textarea name={name} required rows={5} className={base} />
      ) : (
        <input name={name} type={type} required className={base} />
      )}
    </label>
  );
}
