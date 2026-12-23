'use client';

import Link from 'next/link';
import { AnimatePresence, m } from 'framer-motion';
import { memo, useEffect, useState, type MouseEvent } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { SCREENS } from '@/components/device/screens-familia';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { getProductBySlug, products } from '@/lib/products';
import { DOCK_APPS, HOME_APPS } from '@/lib/vitrine';

/* Geometria da tela inicial no canvas 390×844. O zoom de abertura parte do
   centro de cada ícone, então posição e desenho saem dos mesmos números. */
const ICON = 64;
const COL = (i: number) => 20 + 87.5 * (i + 0.5);
const GRID_TOP = 238;
const ROW = 113;
const DOCK_Y = 775;

function iconCenter(slug: string): { x: number; y: number } {
  const g = HOME_APPS.indexOf(slug);
  if (g >= 0) return { x: COL(g % 4), y: GRID_TOP + Math.floor(g / 4) * ROW + ICON / 2 };
  return { x: COL(Math.max(DOCK_APPS.indexOf(slug), 0)), y: DOCK_Y };
}

/** Clique simples abre dentro da página; Ctrl, Shift e botão do meio seguem o link. */
export function isPlainClick(e: MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

const OPEN = { type: 'spring', stiffness: 210, damping: 27 } as const;
const HALF_CUT = (844 - 390) / 2;

type Props = { open: string | null; still: boolean; onOpen: (slug: string) => void; onHome: () => void };

export function PhoneOS({ open, still, onOpen, onHome }: Props) {
  const { t } = useLanguage();
  const transition = still ? { duration: 0 } : OPEN;

  return (
    <div className="relative h-full w-full select-none overflow-hidden" style={{ background: '#0A0A0A' }}>
      {/* Fora da camada que encolhe: ao abrir um app só os ícones recuam */}
      <div className="wallpaper absolute inset-0" />
      <m.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: open ? 0.92 : 1, opacity: open ? 0.35 : 1 }}
        transition={transition}
        aria-hidden={open ? true : undefined}
      >
        <Home onOpen={onOpen} disabled={open !== null} />
      </m.div>

      <AnimatePresence>
        {open && <OpenApp key={open} slug={open} transition={transition} />}
      </AnimatePresence>

      {open && (
        <button
          type="button"
          onClick={onHome}
          aria-label={t.vitrine.home}
          className="group absolute inset-x-0 bottom-0 z-20 flex h-9 items-end justify-center pb-2.5"
        >
          <span className="h-[5px] w-[136px] rounded-full bg-[#8a8a8a]/80 transition-[width] duration-300 group-hover:w-[168px]" />
        </button>
      )}
    </div>
  );
}

function OpenApp({ slug, transition }: { slug: string; transition: object }) {
  const { x, y } = iconCenter(slug);
  const Screen = SCREENS[slug];
  const small = {
    x: x - 195,
    y: y - 422,
    scale: ICON / 390,
    clipPath: `inset(${HALF_CUT}px 0px ${HALF_CUT}px 0px round 88px)`,
  };
  return (
    <m.div
      className="absolute inset-0 z-10"
      style={{ background: getProductBySlug(slug)?.iconGradient[1] }}
      initial={small}
      animate={{ x: 0, y: 0, scale: 1, clipPath: 'inset(0px 0px 0px 0px round 0px)' }}
      exit={{ ...small, zIndex: 5 }}
      transition={transition}
    >
      <m.div
        className="app-enter h-full w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
      >
        {Screen ? <Screen /> : null}
      </m.div>
      {/* O próprio ícone cobre o app nos primeiros quadros, como no iOS */}
      <m.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0"
        style={{ top: HALF_CUT }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <AppIcon slug={slug} size={390} />
      </m.div>
    </m.div>
  );
}

const Home = memo(function Home({ onOpen, disabled }: { onOpen: (slug: string) => void; disabled: boolean }) {
  const { t, locale } = useLanguage();
  const now = useClock(locale === 'en' ? 'en-US' : 'pt-BR');

  return (
    <div className="absolute inset-0 text-bone-50" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <div className="absolute inset-x-0 top-0 flex h-[54px] items-end justify-between px-9 pb-1.5 text-[15px] font-semibold">
        <span>{now.time}</span>
        <Battery />
      </div>

      <div className="glass absolute left-5 right-5 top-[68px] h-[144px] rounded-[30px] p-5">
        <div className="text-[13px] font-medium text-gold-200">{now.date}</div>
        <div className="mt-2 font-display text-[31px] font-light leading-[1.04] tracking-tight">
          <span className="text-gold-300">{products.length}</span> {t.vitrine.widget}
        </div>
      </div>

      {HOME_APPS.map((slug) => (
        <HomeIcon key={slug} slug={slug} onOpen={onOpen} disabled={disabled} label />
      ))}

      {/* As duas casas livres da grade são do próximo cliente */}
      <a
        href="#contato"
        tabIndex={disabled ? -1 : 0}
        className="glass absolute flex flex-col justify-center rounded-[22px] px-4 transition-colors hover:bg-white/15"
        style={{ left: COL(2) - 37, top: GRID_TOP + 3 * ROW - 3, width: 162, height: 82 }}
      >
        <span className="text-[14px] font-semibold leading-tight">{t.vitrine.yours}</span>
        <span className="mt-1 text-[12px] leading-tight text-gold-200">{t.vitrine.yoursAction}</span>
      </a>

      <div className="glass absolute left-3 right-3 rounded-[34px]" style={{ top: DOCK_Y - 46, height: 92 }} />
      {DOCK_APPS.map((slug) => (
        <HomeIcon key={slug} slug={slug} onOpen={onOpen} disabled={disabled} />
      ))}
    </div>
  );
});

function HomeIcon({ slug, onOpen, disabled, label }: { slug: string; onOpen: (s: string) => void; disabled: boolean; label?: boolean }) {
  const { localeHref } = useLanguage();
  const product = getProductBySlug(slug);
  if (!product) return null;
  const { x, y } = iconCenter(slug);
  return (
    <Link
      href={localeHref(`/portfolio/${slug}/`)}
      prefetch={false}
      aria-label={product.name}
      tabIndex={disabled ? -1 : 0}
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        onOpen(slug);
      }}
      className="group absolute block w-[86px] rounded-2xl text-center"
      style={{ left: x - 43, top: y - ICON / 2 }}
    >
      <AppIcon
        slug={slug}
        size={ICON}
        className="mx-auto block drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-spring group-hover:scale-110 group-active:scale-95"
      />
      {label && <span className="mt-[7px] block truncate text-[12px] leading-none text-bone-50/90">{product.homeLabel ?? product.name}</span>}
    </Link>
  );
}

function Battery() {
  return (
    <svg width="27" height="13" viewBox="0 0 25 12" aria-hidden>
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" fill="none" stroke="#fff" opacity="0.45" />
      <rect x="2" y="2" width="15" height="8" rx="2" fill="#fff" />
      <path d="M23 4 v4 a2.2 2.2 0 0 0 0-4Z" fill="#fff" opacity="0.45" />
    </svg>
  );
}

/** Hora e data do visitante; vazio no HTML estático para não divergir na hidratação. */
function useClock(lang: string) {
  const [now, setNow] = useState({ time: '', date: '\u00a0' });
  useEffect(() => {
    const update = () => {
      const d = new Date();
      setNow({
        time: d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', hour12: false }),
        date: d.toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }),
      });
    };
    update();
    const id = setInterval(update, 20_000);
    return () => clearInterval(id);
  }, [lang]);
  return now;
}
