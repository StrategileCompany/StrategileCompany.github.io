'use client';

import { usePathname } from 'next/navigation';
import { m, useScroll, useTransform } from 'framer-motion';
import { Logo } from '@/components/Logo';
import { LangToggle } from '@/components/LangToggle';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { STRATEGILE_WHATSAPP } from '@/lib/strategile-venda';

export function Header() {
  const { t, localeHref } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '/en' || pathname === '/en/';
  const prefix = isHome ? '' : localeHref('/');

  // Na página de vendas do Strategile o botão do topo leva a mensagem dela.
  const whatsappHref = pathname?.startsWith('/portfolio/strategile')
    ? STRATEGILE_WHATSAPP
    : `https://wa.me/${t.cta.whatsapp}?text=${encodeURIComponent(t.cta.whatsappText)}`;

  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 120], ['rgba(10,10,10,0)', 'rgba(10,10,10,0.72)']);
  const line = useTransform(scrollY, [0, 120], ['rgba(245,240,232,0)', 'rgba(245,240,232,0.08)']);
  const blur = useTransform(scrollY, [0, 120], ['blur(0px)', 'blur(14px)']);

  const links = [
    { href: `${prefix}#portfolio`, label: t.nav.portfolio },
    { href: `${prefix}#estudio`, label: t.nav.studio },
    { href: `${prefix}#contato`, label: t.nav.contact },
  ];

  return (
    <m.header
      style={{ backgroundColor: bg, backdropFilter: blur, borderColor: line }}
      className="fixed inset-x-0 top-0 z-50 border-b"
    >
      <div className="flex items-center justify-between gap-2 px-4 py-4 sm:px-10">
        <Logo className="text-base sm:text-[1.15rem]" />
        <nav aria-label="principal" className="hidden items-center gap-8 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-caption text-bone-200/70 transition-colors duration-200 hover:text-bone-50"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* No celular o menu some (hidden sm:flex) e o topo ficava sem nenhum
              caminho para contato até o fim da página. Esta pílula fica fixa no
              topo em toda tela; o ClickTracking conta como contato_whatsapp com
              origem "topo". */}
          {t.cta.whatsapp && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-bone-50 px-3 py-2 sm:px-3.5 sm:py-1.5 text-eyebrow font-medium text-ink-950 transition-colors duration-200 hover:bg-gold-100"
            >
              {t.cta.whatsappLabel}{' '}
              <span aria-hidden className="hidden sm:inline">
                ↗
              </span>
            </a>
          )}
          <LangToggle />
        </div>
      </div>
    </m.header>
  );
}
