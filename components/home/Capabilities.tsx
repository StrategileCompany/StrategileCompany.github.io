'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { AUTOMACAO_PATH } from '@/lib/automacao';
import { SOB_MEDIDA_PATH } from '@/lib/sob-medida';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Capabilities() {
  const { t, locale } = useLanguage();

  return (
    <section id="capacidades" className="relative bg-ink-950 px-6 pb-32 pt-24 sm:px-10 lg:pb-44 lg:pt-32">
      <div className="container-editorial">
        <m.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-mono text-eyebrow uppercase tracking-[0.35em] text-gold-200/70"
        >
          {t.capabilities.kicker}
        </m.p>
        <m.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
          className="mt-5 font-display font-light text-h2 text-bone-50"
        >
          {t.capabilities.title}
        </m.h2>

        <div className="mt-14 grid gap-x-12 gap-y-0 lg:grid-cols-2">
          {t.capabilities.items.map((item, i) => (
            <m.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease: EASE }}
              className="group flex gap-6 border-t border-bone-100/10 py-7 transition-colors duration-300 hover:border-gold-300/30"
            >
              <span className="font-mono text-micro text-gold-300/60 pt-1.5 tabular-nums">
                0{i + 1}
              </span>
              <div>
                <h3 className="text-body-lg font-medium text-bone-50 transition-colors duration-300 group-hover:text-gold-100">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[44ch] text-body-sm leading-relaxed text-bone-200/60">
                  {item.detail}
                </p>
              </div>
            </m.div>
          ))}
        </div>

        {locale === 'pt' && (
          <div className="mt-8 flex flex-col items-start gap-x-10 gap-y-4 sm:flex-row sm:flex-wrap">
            <Link
              href={AUTOMACAO_PATH}
              className="inline-flex min-h-11 items-center text-body text-gold-200 underline decoration-gold-200/40 underline-offset-8 transition-colors hover:text-gold-100"
            >
              <span>
                Calcular as horas de tarefa manual&nbsp;<span aria-hidden>→</span>
              </span>
            </Link>
            <Link
              href={SOB_MEDIDA_PATH}
              className="inline-flex min-h-11 items-center text-body text-gold-200 underline decoration-gold-200/40 underline-offset-8 transition-colors hover:text-gold-100"
            >
              <span>
                Quando vale a pena um sistema sob medida&nbsp;<span aria-hidden>→</span>
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
