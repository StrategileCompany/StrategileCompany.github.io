'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { getProductBySlug } from '@/lib/products';
import { DOCK_APPS, HOME_APPS, segments, whatsappHref } from '@/lib/vitrine';
import type { Origin } from './PocketApp';

/** As telas dos apps só descem quando o visitante abre o primeiro. */
const PocketApp = dynamic(() => import('./PocketApp').then((mod) => mod.PocketApp), { ssr: false });

const STATE_KEY = 'vitrineApp';

function plain(e: MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

/**
 * Vitrine do celular: o aparelho do visitante é o mockup. Sem moldura e sem
 * barra de status falsa, a primeira tela da página é uma tela inicial com
 * ícones que abrem em tela cheia. O botão ou o gesto de voltar fecha o app.
 */
export function PocketScene() {
  const { t, locale } = useLanguage();
  const [app, setApp] = useState<{ slug: string; origin: Origin | null } | null>(null);

  useEffect(() => {
    const read = () => {
      const slug = (window.history.state as Record<string, unknown> | null)?.[STATE_KEY];
      setApp((cur) => (typeof slug === 'string' ? (cur?.slug === slug ? cur : { slug, origin: null }) : null));
    };
    // Voltar da página completa do produto reabre o app de onde a pessoa saiu
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  const open = useCallback((slug: string, el: Element) => {
    const r = (el.querySelector('svg') ?? el).getBoundingClientRect();
    window.history.pushState({ ...window.history.state, [STATE_KEY]: slug }, '');
    setApp({ slug, origin: { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width } });
  }, []);
  const close = useCallback(() => window.history.back(), []);

  return (
    <div className="relative bg-ink-950" data-scene="pocket">
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden px-4 pb-2.5 pt-[4.4rem]">
        <div className="wallpaper absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
          {/* Visível já no HTML estático: é o LCP do celular */}
          <div className="glass rounded-[28px] px-5 py-[min(1.25rem,1.9svh)]">
            <h1 className="text-balance font-display text-[clamp(1.6rem,min(8vw,4.9svh),2.4rem)] font-light leading-[1.02] tracking-[-0.03em] text-bone-50">
              {t.hero.titleA} <em className="text-gold-300">{t.hero.titleB}</em>
            </h1>
            <p className="mt-1.5 text-[0.9375rem] leading-snug text-bone-200/85">{t.vitrine.hintMobile}</p>
          </div>

          <div className="mt-[min(1.5rem,1.9svh)] grid flex-1 grid-cols-4 content-between gap-y-[min(1rem,1.1svh)]">
            {HOME_APPS.map((slug, i) => (
              <PocketIcon key={slug} slug={slug} index={i} onOpen={open} label />
            ))}
            <a href="#contato" className="glass pocket-pop col-span-3 mx-1 flex flex-col justify-center self-start rounded-[20px] px-3.5 py-2.5" style={{ animationDelay: '.42s' }}>
              <span className="text-[0.875rem] font-semibold leading-tight text-bone-50">{t.vitrine.yours}</span>
              <span className="mt-1 text-[0.8125rem] leading-tight text-gold-200">{t.vitrine.yoursAction}</span>
            </a>
          </div>

          <div className="glass mt-[min(1rem,1.5svh)] grid grid-cols-4 rounded-[30px] py-[min(.75rem,1.5svh)]">
            {DOCK_APPS.map((slug, i) => (
              <PocketIcon key={slug} slug={slug} index={HOME_APPS.length + 1 + i} onOpen={open} />
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="px-4 pb-24 pt-20">
        <div className="mx-auto max-w-[34rem]">
          <h2 className="text-balance px-2 font-display text-h2 font-light text-bone-50">{t.vitrine.areaLabel}</h2>
          <p className="mt-4 px-2 text-body text-bone-200/75">{t.hero.subtitle}</p>
          <ul className="no-scrollbar -mx-4 mt-7 flex gap-2 overflow-x-auto px-6 pb-1">
            {segments.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#para-${s.id}`} className="inline-flex min-h-[44px] items-center rounded-full bg-white/[0.08] px-4 text-body-sm text-bone-100/90">
                  {s.copy[locale].chip}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4">
            {segments.map((s) => {
              const c = s.copy[locale];
              const lead = getProductBySlug(s.apps[0]);
              return (
                <section
                  key={s.id}
                  id={`para-${s.id}`}
                  className="scroll-mt-20 overflow-hidden rounded-[30px] px-5 pb-6 pt-6"
                  style={{ background: `radial-gradient(130% 90% at 100% 0%, ${lead?.accent ?? '#C9A96B'}38, transparent 62%), #151514` }}
                >
                  <p className="text-body-sm text-gold-200">{c.kicker}</p>
                  <h3 className="mt-2 text-balance font-display text-[1.95rem] font-light leading-[1.06] tracking-[-0.025em] text-bone-50">{c.title}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-bone-200/80">{c.body}</p>
                  <div className="mt-5 grid grid-cols-4">
                    {s.apps.map((slug) => (
                      <PocketIcon key={slug} slug={slug} onOpen={open} label />
                    ))}
                  </div>
                  <a
                    href={whatsappHref(c.ask)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-bone-50 px-6 text-body-sm font-medium text-ink-950"
                  >
                    {c.action} <span aria-hidden>↗</span>
                  </a>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {app && <PocketApp key={app.slug} slug={app.slug} origin={app.origin} onClose={close} />}
    </div>
  );
}

function PocketIcon({ slug, index, label, onOpen }: { slug: string; index?: number; label?: boolean; onOpen: (slug: string, el: Element) => void }) {
  const { localeHref } = useLanguage();
  const p = getProductBySlug(slug);
  if (!p) return null;
  return (
    <Link
      href={localeHref(`/portfolio/${slug}/`)}
      prefetch={false}
      aria-label={p.name}
      onClick={(e) => {
        if (!plain(e)) return;
        e.preventDefault();
        onOpen(slug, e.currentTarget);
      }}
      className={`block text-center transition-transform duration-150 active:scale-90 ${index === undefined ? '' : 'pocket-pop'}`}
      style={index === undefined ? undefined : { animationDelay: `${index * 0.03}s` }}
    >
      <AppIcon slug={slug} size={60} className="mx-auto h-[clamp(48px,min(15.5vw,8svh),72px)] w-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]" />
      {label && <span className="mt-1 block truncate px-0.5 text-[0.75rem] leading-tight text-bone-50/90">{p.homeLabel ?? p.name}</span>}
    </Link>
  );
}
