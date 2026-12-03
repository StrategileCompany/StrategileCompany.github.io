'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { products } from '@/lib/products';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { AppIcon } from '@/components/icons/AppIcon';
import { ShaderBackdrop } from '@/components/ShaderBackdrop';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * A cena coreografada do computador (iPhone em CSS, 10 telas-mock, ícones
 * voando com scroll) mora em ./DesktopScene e só é baixada quando a tela tem
 * 1024 px ou mais. Antes ela vinha no mesmo pacote da home: o celular baixava
 * e processava todo esse código sem nunca usar.
 */
const DesktopScene = dynamic(() => import('./DesktopScene').then((m) => m.DesktopScene), {
  ssr: false,
  loading: () => <StackedScene />,
});

export function HomeScene() {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Antes da hidratação decidir, renderiza o layout simples (válido em ambos)
  if (isDesktop && !reduce) return <DesktopScene />;
  return <StackedScene />;
}

/* ————————————————— Stacked: mobile e reduced-motion ————————————————— */

function StackedScene() {
  const { t, locale, localeHref } = useLanguage();

  return (
    <div className="relative">
      <section className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden bg-ink-950 px-6 py-24 sm:px-10">
        <div className="absolute inset-0">
          <ShaderBackdrop className="absolute inset-0" />
        </div>
        <div className="relative">
          <p className="font-mono text-eyebrow uppercase tracking-[0.3em] text-gold-200/80">{t.hero.kicker}</p>
          {/* Título e subtítulo saem visíveis já no HTML estático. Este é o
              hero do celular (e de todo visitante antes da hidratação): com
              opacity 0 no SSR, o LCP esperava o JS do framer-motion carregar e
              a animação terminar (4,5 s no PageSpeed mobile em 03/12). A
              coreografia palavra a palavra continua na DesktopScene. */}
          <h1 className="mt-6 font-display font-light text-display text-bone-50">
            {t.hero.titleA}
            <br />
            <em className="text-gold-300">{t.hero.titleB}</em>
          </h1>
          <p className="mt-7 max-w-[32rem] text-body-lg text-bone-200/75">{t.hero.subtitle}</p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-body-sm font-medium text-ink-950"
            >
              {t.hero.ctaPrimary} <span aria-hidden>↓</span>
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-bone-100/20 px-6 py-3 text-body-sm text-bone-100/85"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </section>

      <section id="portfolio" className="relative bg-ink-950 px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-eyebrow uppercase tracking-[0.3em] text-gold-200/70">
            {t.homescreen.kicker}
          </p>
          <h2 className="mt-3 font-display font-light text-h2 text-bone-50">{t.homescreen.title}</h2>
          <p className="mt-3 text-body text-bone-200/65">{t.homescreen.tapHint}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-x-4 gap-y-9 justify-items-center sm:max-w-lg sm:grid-cols-4">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 22, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: EASE }}
            >
              <Link href={localeHref(`/portfolio/${p.slug}/`)} className="block text-center" aria-label={p.name}>
                <AppIcon slug={p.slug} size={76} className="drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]" />
                <div className="mt-2 text-caption text-bone-100/80">{p.name}</div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-200/40">
                  {p.category[locale]}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
