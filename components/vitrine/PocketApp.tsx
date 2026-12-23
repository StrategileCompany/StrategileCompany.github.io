'use client';

import { m, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import { SCREENS } from '@/components/device/screens-familia';
import { AppIcon } from '@/components/icons/AppIcon';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { getProductBySlug } from '@/lib/products';
import { ProductBrief } from './ProductBrief';

export type Origin = { x: number; y: number; size: number };

/**
 * App aberto em tela cheia no celular do visitante: a tela do produto cresce a
 * partir do ícone tocado e uma folha sobe com o texto. Recolher a folha deixa
 * a tela do app inteira à vista; arrastar mais uma vez para baixo fecha.
 */
export function PocketApp({ slug, origin, onClose }: { slug: string; origin: Origin | null; onClose: () => void }) {
  const { t, locale } = useLanguage();
  const still = useReducedMotion() ?? false;
  const product = getProductBySlug(slug);
  const Screen = SCREENS[slug];
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [sheet, setSheet] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchY = useRef<number | null>(null);
  // A folha espera o app aparecer inteiro na primeira vez; depois responde na hora
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Trava a rolagem do fundo, pinta a barra do navegador e devolve tudo ao sair
  useEffect(() => {
    const root = document.documentElement;
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const before = { overflow: root.style.overflow, theme: theme?.content, focus: document.activeElement as HTMLElement | null };
    root.style.overflow = 'hidden';
    if (theme) theme.content = '#151514';
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = before.overflow;
      if (theme && before.theme) theme.content = before.theme;
      before.focus?.focus?.({ preventScroll: true });
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!product) return null;

  const { w, h } = size;
  // Em telas largas o app não estica sem limite: fica centrado sobre a cor dele
  const scale = Math.min(w / 390, h / 640);
  const cut = Math.max((h - w) / 2, 0);
  const from = origin ?? { x: w / 2, y: h / 2, size: w * 0.8 };
  const closed = {
    x: from.x - w / 2,
    y: from.y - h / 2,
    scale: from.size / Math.min(w, h),
    clipPath: `inset(${cut}px 0px ${cut}px 0px round ${Math.round(w * 0.225)}px)`,
  };

  const onTouchStart = (e: TouchEvent) => {
    touchY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchY.current === null) return;
    const dy = e.changedTouches[0].clientY - touchY.current;
    touchY.current = null;
    if (dy < -30) setSheet(true);
    else if (dy > 30) {
      if (sheet) setSheet(false);
      else onClose();
    }
  };

  return createPortal(
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-[70] overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${product.iconGradient[0]}, ${product.iconGradient[1]})` }}
      initial={still ? { opacity: 0 } : closed}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, clipPath: 'inset(0px 0px 0px 0px round 0px)' }}
      transition={still ? { duration: 0.15 } : { type: 'spring', stiffness: 230, damping: 28 }}
    >
      <div className="mock-immersive app-enter absolute left-1/2 top-0" style={{ width: 390, height: 844, marginLeft: -195, transform: `scale(${scale})`, transformOrigin: 'top center' }}>
        {Screen ? <Screen /> : null}
      </div>
      {!still && origin && (
        <m.div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.22, delay: 0.05 }}>
          <AppIcon slug={slug} size={w} />
        </m.div>
      )}

      <m.div
        className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-h-[58%] max-w-[36rem] flex-col rounded-t-[30px] bg-[#151514] shadow-[0_-20px_60px_rgba(0,0,0,.45)]"
        initial={{ y: '100%' }}
        animate={{ y: sheet ? '0%' : 'calc(100% - 92px)' }}
        onAnimationComplete={() => setSettled(true)}
        transition={still ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32, delay: settled ? 0 : 0.5 }}
      >
        <div className="relative flex h-[92px] shrink-0 items-center pr-3 pt-3" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ touchAction: 'none' }}>
          <span aria-hidden className="absolute left-1/2 top-2.5 h-[5px] w-10 -translate-x-1/2 rounded-full bg-white/25" />
          <button
            type="button"
            onClick={() => setSheet((v) => !v)}
            aria-expanded={sheet}
            aria-label={sheet ? t.vitrine.showScreen : t.vitrine.showText}
            className="flex min-w-0 flex-1 items-center gap-3.5 py-2 pl-5 text-left"
          >
            <AppIcon slug={slug} size={46} />
            <span className="min-w-0 flex-1">
              <span className="block text-[1.125rem] font-semibold leading-tight text-bone-50">{product.name}</span>
              <span className="block truncate text-caption text-bone-200/70">{product.category[locale]}</span>
            </span>
            <span aria-hidden className="flex h-11 w-9 items-center justify-center text-bone-200/70">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${sheet ? '' : 'rotate-180'}`}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.vitrine.close}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-bone-50"
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-1" inert={sheet ? undefined : ('' as unknown as boolean)}>
          <ProductBrief product={product} compact />
        </div>
      </m.div>
    </m.div>,
    document.body,
  );
}
