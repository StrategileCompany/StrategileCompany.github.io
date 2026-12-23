'use client';

import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { segments } from '@/lib/vitrine';

/**
 * Topo do computador. Também é o que o HTML estático mostra antes de a cena 3D
 * chegar (`placeholder`), para o texto já nascer no lugar certo. No placeholder
 * o título não é h1: o h1 do HTML estático é o da versão de celular.
 */
export function StudioHero({ placeholder = false }: { placeholder?: boolean }) {
  const { t, locale } = useLanguage();
  const Title = placeholder ? 'p' : 'h1';
  return (
    <div className="flex h-screen min-h-[560px] w-[56vw] flex-col justify-center pb-4 pl-[7vw] pr-4 pt-16">
      <div className="pointer-events-auto">
        <Title
          className="font-display font-light leading-[0.98] tracking-[-0.04em] text-bone-50"
          style={{ fontSize: 'min(5.7vw, 11vh, 7rem)' }}
        >
          {t.hero.titleA}
          <em className="block text-balance text-gold-300">{t.hero.titleB}</em>
        </Title>
        <p className="mt-[min(1.75rem,3vh)] max-w-[34rem] text-body text-bone-200/80 xl:text-body-lg">
          {t.hero.subtitle} {t.vitrine.hintDesktop}
        </p>
        <div className="mt-[min(2rem,3.5vh)] flex flex-wrap items-center gap-4">
          <a
            href="#contato"
            className="inline-flex min-h-[48px] items-center rounded-full bg-bone-50 px-7 text-body-sm font-medium text-ink-950 transition-colors hover:bg-gold-100"
          >
            {t.hero.ctaSecondary}
          </a>
          <a
            href="#portfolio"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-bone-100/25 px-7 text-body-sm text-bone-100 transition-colors hover:border-gold-300/60"
          >
            {t.hero.ctaPrimary} <span aria-hidden>↓</span>
          </a>
        </div>
        <nav aria-label={t.vitrine.areaLabel} className="mt-[min(3rem,5vh)] max-w-[40rem] [@media(max-height:640px)]:hidden">
          <p className="text-body-sm text-bone-200/60">{t.vitrine.areaLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {segments.map((s) => (
              <li key={s.id}>
                <a
                  href={`#para-${s.id}`}
                  className="inline-flex min-h-[38px] items-center rounded-full bg-white/[0.07] px-4 text-caption text-bone-100/90 transition-colors hover:bg-white/15"
                >
                  {s.copy[locale].chip}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
