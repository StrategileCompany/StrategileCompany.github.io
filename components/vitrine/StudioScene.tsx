'use client';

import Link from 'next/link';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { ShaderBackdrop } from '@/components/ShaderBackdrop';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { getProductBySlug } from '@/lib/products';
import { TOUR, segments, whatsappHref } from '@/lib/vitrine';
import { Phone3D } from './Phone3D';
import { isPlainClick, PhoneOS } from './PhoneOS';
import { ProductBrief } from './ProductBrief';
import { StudioHero } from './StudioHero';

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLD = '#C9A96B';
const TOUR_START = 3200;
const TOUR_STEP = 3800;

/** Uma pose por trecho da página, alternando o lado para o aparelho nunca repetir o ângulo. */
const POSES = [
  { rx: 5, ry: -20, rz: 2 },
  { rx: 3, ry: 17, rz: -2 },
  { rx: 7, ry: -14, rz: 3 },
  { rx: 2, ry: 21, rz: -1 },
];
const FACING = { rx: 2, ry: -8, rz: 0 };

/**
 * Vitrine do computador: o celular fica preso à direita enquanto a coluna da
 * esquerda fala com um público de cada vez. Quem manda na tela do aparelho, em
 * ordem: o clique do visitante, o trecho que está sendo lido, o passeio do topo.
 */
export function StudioScene() {
  const { t, locale, localeHref } = useLanguage();
  const still = useReducedMotion() ?? false;
  const [stop, setStop] = useState(-1); // -1 = topo; 0..n-1 = públicos; n = convite final
  const [picked, setPicked] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [tour, setTour] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);
  const phoneH = usePhoneHeight();

  // Qual trecho está no meio da janela
  useEffect(() => {
    const root = flowRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setStop(Number((e.target as HTMLElement).dataset.stop));
          setPicked(null);
          setFocus(null);
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    root.querySelectorAll('[data-stop]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Passeio: abre um app, volta para a tela inicial, abre o próximo
  const touring = stop === -1 && !touched && !still;
  useEffect(() => {
    if (!touring) {
      setTour(null);
      return;
    }
    let i = 0;
    let id = 0;
    const step = () => {
      const showApp = i % 2 === 0;
      setTour(showApp ? TOUR[(i / 2) % TOUR.length] : null);
      i += 1;
      id = window.setTimeout(step, showApp ? TOUR_STEP : 1300);
    };
    id = window.setTimeout(step, TOUR_START);
    return () => window.clearTimeout(id);
  }, [touring]);

  const segment = segments[stop];
  const open = picked ?? (segment ? focus ?? segment.apps[0] : tour);
  // "Início" dentro de um trecho mostra a grade, em vez de reabrir o app do trecho
  const [atHome, setAtHome] = useState(false);
  useEffect(() => setAtHome(false), [stop]);
  const shown = atHome && !picked ? null : open;

  const pick = useCallback((slug: string) => {
    setTouched(true);
    setPicked(slug);
  }, []);
  const goHome = useCallback(() => {
    setTouched(true);
    setPicked(null);
    setAtHome(true);
  }, []);

  useEffect(() => {
    if (!picked) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && goHome();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked, goHome]);

  const tourIndex = tour ? TOUR.indexOf(tour) : -1;
  const pose = useMemo(() => {
    if (still) return { rx: 0, ry: -12, rz: 0 };
    if (picked) return FACING;
    if (stop === -1) return tourIndex < 0 ? POSES[0] : POSES[(tourIndex + 1) % POSES.length];
    return POSES[(stop + 1) % POSES.length];
  }, [still, picked, stop, tourIndex]);

  const product = picked ? getProductBySlug(picked) : undefined;
  const accent = (shown && getProductBySlug(shown)?.accent) || GOLD;

  return (
    <div className="relative bg-ink-950" data-scene="studio">
      <div className="sticky top-0 h-screen min-h-[560px] overflow-hidden">
        <ShaderBackdrop className="absolute inset-0" />
        <div
          aria-hidden
          className="absolute right-[-6vw] top-1/2 aspect-square w-[62vw] -translate-y-1/2 rounded-full opacity-30 transition-[background-color] duration-1000"
          style={{ backgroundColor: accent, WebkitMaskImage: 'radial-gradient(closest-side,#000,transparent)', maskImage: 'radial-gradient(closest-side,#000,transparent)' }}
        />

        <div
          className="absolute right-0 top-0 z-20 flex h-full w-[46vw] items-center justify-center pt-[4vh]"
          onPointerEnter={() => setTouched(true)}
        >
          <Phone3D height={phoneH} pose={pose} accent={accent} still={still} label={t.vitrine.phoneLabel}>
            <PhoneOS open={shown} still={still} onOpen={pick} onHome={goHome} />
          </Phone3D>
        </div>

        <AnimatePresence mode="wait">
          {product && (
            <m.div
              key={product.slug}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: still ? 0 : 0.45, ease: EASE }}
              className="absolute bottom-0 left-0 top-0 z-30 flex w-[54vw] flex-col justify-center overflow-y-auto pb-6 pl-[7vw] pr-6 pt-20"
              data-lenis-prevent
            >
              <button
                type="button"
                onClick={goHome}
                className="mb-6 inline-flex min-h-[40px] w-fit items-center gap-2 text-body-sm text-bone-200/75 transition-colors hover:text-bone-50"
              >
                <span aria-hidden>←</span> {t.vitrine.back}
              </button>
              <div className="mb-5 flex items-center gap-4">
                <AppIcon slug={product.slug} size={60} />
                <div>
                  <h2 className="text-[1.35rem] font-semibold leading-tight text-bone-50">{product.name}</h2>
                  <p className="text-body-sm text-bone-200/65">{product.category[locale]}</p>
                </div>
              </div>
              <ProductBrief product={product} />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* A coluna de texto corre por cima da cena presa. Só ela recebe clique:
          o resto da área deixa passar para o celular. */}
      <div
        ref={flowRef}
        className="pointer-events-none relative z-10 -mt-[max(100vh,560px)] transition-opacity duration-300"
        style={{ opacity: picked ? 0 : 1, visibility: picked ? 'hidden' : 'visible' }}
      >
        <div data-stop={-1}>
          <StudioHero />
        </div>

        <div id="portfolio">
          {segments.map((s, i) => {
            const c = s.copy[locale];
            return (
              <section
                key={s.id}
                id={`para-${s.id}`}
                data-stop={i}
                className="flex min-h-[82vh] w-[54vw] flex-col justify-center py-16 pl-[7vw] pr-6 transition-opacity duration-500"
                style={{ opacity: stop === i ? 1 : 0.28 }}
              >
                <div className="pointer-events-auto">
                  <p className="text-body-sm text-gold-200">{c.kicker}</p>
                  <h2 className="mt-3 max-w-[18ch] text-balance font-display text-h1 font-light text-bone-50" style={{ fontSize: 'clamp(2.1rem, 3.9vw, 4rem)' }}>
                    {c.title}
                  </h2>
                  <p className="mt-5 max-w-[50ch] text-body text-bone-200/80">{c.body}</p>
                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {s.apps.map((slug) => {
                      const p = getProductBySlug(slug);
                      if (!p) return null;
                      const on = stop === i && shown === slug;
                      return (
                        <li key={slug}>
                          <Link
                            href={localeHref(`/portfolio/${slug}/`)}
                            prefetch={false}
                            onPointerEnter={() => {
                              setAtHome(false);
                              setFocus(slug);
                            }}
                            onFocus={() => {
                              setAtHome(false);
                              setFocus(slug);
                            }}
                            onClick={(e) => {
                              if (!isPlainClick(e)) return;
                              e.preventDefault();
                              pick(slug);
                            }}
                            className={`inline-flex items-center gap-3 rounded-2xl border py-2 pl-2 pr-4 text-body-sm transition-colors ${
                              on ? 'border-bone-100/40 bg-white/10 text-bone-50' : 'border-bone-100/12 text-bone-200/80 hover:text-bone-50'
                            }`}
                          >
                            <AppIcon slug={slug} size={38} /> {p.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <a
                    href={whatsappHref(c.ask)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-bone-50 px-7 text-body-sm font-medium text-ink-950 transition-colors hover:bg-gold-100"
                  >
                    {c.action} <span aria-hidden>↗</span>
                  </a>
                </div>
              </section>
            );
          })}
        </div>

        <section
          data-stop={segments.length}
          className="flex min-h-[82vh] w-[54vw] flex-col justify-center py-16 pl-[7vw] pr-6"
        >
          <div className="pointer-events-auto">
            <p className="text-body-sm text-gold-200">{t.vitrine.end.kicker}</p>
            <h2 className="mt-3 max-w-[18ch] text-balance font-display font-light text-bone-50" style={{ fontSize: 'clamp(2.1rem, 3.9vw, 4rem)', lineHeight: 1.03, letterSpacing: '-0.03em' }}>
              {t.vitrine.end.title}
            </h2>
            <p className="mt-5 max-w-[50ch] text-body text-bone-200/80">{t.vitrine.end.body}</p>
            <a
              href={whatsappHref(t.cta.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-bone-50 px-7 text-body-sm font-medium text-ink-950 transition-colors hover:bg-gold-100"
            >
              {t.vitrine.yoursAction} <span aria-hidden>↗</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

/** O aparelho ocupa a altura da janela, sem passar da metade direita. */
function usePhoneHeight(): number {
  const [h, setH] = useState(640);
  useEffect(() => {
    const update = () => setH(Math.round(Math.min(window.innerHeight * 0.83, window.innerWidth * 0.66, 900)));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return h;
}
