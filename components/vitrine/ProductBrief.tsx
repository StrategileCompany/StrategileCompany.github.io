'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { productSiteHref, type Product } from '@/lib/products';
import { whatsappHref } from '@/lib/vitrine';

/** Texto e ações de um app aberto: usado no painel do computador e na folha do celular. */
export function ProductBrief({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { t, locale, localeHref } = useLanguage();
  const copy = product.copy[locale];
  const site = productSiteHref(product);

  return (
    <>
      <p className={`font-display font-light leading-[1.08] tracking-tight text-bone-50 ${compact ? 'text-[1.65rem]' : 'text-[clamp(1.9rem,3.1vw,3.1rem)]'}`}>
        {copy.tagline}
      </p>
      <p className="mt-3 text-body-sm text-gold-200">
        {t.vitrine.forLabel} {copy.audience}.
      </p>
      <p className={`mt-4 max-w-[54ch] text-bone-200/80 ${compact ? 'text-body-sm' : 'text-body'}`}>{copy.essence}</p>
      <ul className="mt-5 space-y-2.5">
        {copy.capabilities.map((cap) => (
          <li key={cap} className="flex gap-3 text-body-sm text-bone-200/80">
            <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: product.accent }} />
            {cap}
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={whatsappHref(copy.ask)}
          target="_blank"
          rel="noopener noreferrer"
          data-evento="contato_whatsapp"
          data-produto={product.slug}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-bone-50 px-6 text-body-sm font-medium text-ink-950 transition-colors hover:bg-gold-100"
        >
          {t.vitrine.talk} <span aria-hidden>↗</span>
        </a>
        {site && (
          <a
            href={site}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="site_produto"
            data-produto={product.slug}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-bone-100/25 px-5 text-body-sm text-bone-100 transition-colors hover:border-gold-300/60"
          >
            {t.vitrine.visit} <span aria-hidden>↗</span>
          </a>
        )}
        <Link
          href={localeHref(`/portfolio/${product.slug}/`)}
          className="inline-flex min-h-[46px] items-center px-2 text-body-sm text-bone-200/80 underline decoration-bone-200/30 underline-offset-4 transition-colors hover:text-bone-50"
        >
          {t.vitrine.details}
        </Link>
      </div>
    </>
  );
}
