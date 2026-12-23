'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { getAdjacentProducts, productSiteHref, type Product } from '@/lib/products';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { AppIcon } from '@/components/icons/AppIcon';
import { IphoneFrame } from '@/components/device/IphoneFrame';
import { SCREENS } from '@/components/device/screens-familia';
import { whatsappHref } from '@/lib/vitrine';
import { RevealText } from '@/components/RevealText';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Páginas de busca do site de cada produto (em português). A landing as lista
 * em "Guias": é o caminho que o Google segue para achar essas páginas novas, e
 * quem chega pela vitrine vai direto ao assunto que procura. Os endereços ficam
 * sem utm de propósito, para não criar cópias da página na busca; o clique é
 * contado aqui como guia_produto. Página nova num app entra nesta lista.
 */
const GUIDES: Record<string, { href: string; label: string }[]> = {
  atendalis: [
    { href: 'https://agenda.blackfindr.com.br/dentistas', label: 'Agenda para consultório odontológico' },
    { href: 'https://agenda.blackfindr.com.br/saloes', label: 'Agenda para salão de beleza com equipe' },
    { href: 'https://agenda.blackfindr.com.br/barbearias', label: 'Agenda e fila para barbearia' },
  ],
  transcribr: [
    { href: 'https://aitranscribr.com/gravador-de-reuniao', label: 'Gravador de reunião com IA' },
    { href: 'https://aitranscribr.com/transcrever-reuniao', label: 'Como transcrever uma reunião' },
    { href: 'https://aitranscribr.com/ata-de-reuniao', label: 'Ata de reunião pronta' },
    { href: 'https://aitranscribr.com/transcrever-audio-em-texto', label: 'Transcrever áudio em texto' },
    { href: 'https://aitranscribr.com/transcrever-aula', label: 'Transcrever aula' },
    { href: 'https://aitranscribr.com/transcrever-entrevista', label: 'Transcrever entrevista' },
    { href: 'https://aitranscribr.com/alternativa-ao-plaud', label: 'Alternativa ao Plaud' },
  ],
  checkolino: [
    { href: 'https://checkolino.vercel.app/quanto-dar-de-mesada/', label: 'Quanto dar de mesada por idade' },
    { href: 'https://checkolino.vercel.app/tarefas-domesticas-por-idade/', label: 'Tarefas domésticas por idade' },
    { href: 'https://checkolino.vercel.app/quadro-de-recompensas/', label: 'Quadro de recompensas para crianças' },
  ],
  'rotina-infantil': [
    { href: 'https://rotinainfantil.app.br/quadro-de-rotina-para-imprimir/', label: 'Quadro de rotina para imprimir' },
  ],
};

export function ProductLanding({ product }: { product: Product }) {
  const { t, locale, localeHref } = useLanguage();
  const copy = product.copy[locale];
  const { prev, next } = getAdjacentProducts(product.slug);
  const Screen = SCREENS[product.slug];
  const siteHref = productSiteHref(product);
  const guides = GUIDES[product.slug] ?? [];

  return (
    <article className="relative bg-ink-950">
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:pb-28 lg:pt-40">
        {/* aura na cor do produto */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20vh] left-[55%] h-[80vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.1]"
          style={{ background: `radial-gradient(ellipse, ${product.accent} 0%, transparent 68%)` }}
        />

        <div className="container-editorial relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-mono text-eyebrow uppercase tracking-[0.3em] text-bone-200/60"
            >
              {t.product.kicker} · {product.category[locale]}
            </m.div>

            <div className="mt-8 flex items-center gap-6">
              <m.div
                initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.15 }}
              >
                <AppIcon slug={product.slug} size={84} className="drop-shadow-[0_16px_32px_rgba(0,0,0,0.5)]" />
              </m.div>
              <h1 className="font-display font-light text-h1 text-bone-50">
                <RevealText splitWords text={product.name} delay={0.2} />
              </h1>
            </div>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="mt-7 font-display text-h3 italic font-light"
              style={{ color: product.accent }}
            >
              {copy.tagline}
            </m.p>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
              className="mt-6 max-w-[52ch] text-body-lg leading-relaxed text-bone-200/75"
            >
              {copy.essence}
            </m.p>
            <p className="mt-4 max-w-[52ch] text-body-sm text-gold-200">
              {t.vitrine.forLabel} {copy.audience}.
            </p>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-2.5"
            >
              <span
                className="rounded-full px-4 py-1.5 font-mono text-micro uppercase tracking-[0.16em]"
                style={{ color: product.accent, border: `1px solid ${product.accent}55` }}
              >
                {t.product.platform[product.platform]}
              </span>
              {/* Maturidade dita: o portfólio mistura sistema com anos de operação
                  e produto em construção — esconder a diferença nivela por baixo. */}
              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-micro uppercase tracking-[0.16em] ${
                  product.status === 'production'
                    ? 'border border-emerald-300/35 text-emerald-200/90'
                    : product.status === 'development'
                      ? 'border border-gold-200/35 text-gold-200/90'
                      : 'border border-bone-100/20 text-bone-200/70'
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full ${
                    product.status === 'production'
                      ? 'bg-emerald-300'
                      : product.status === 'development'
                        ? 'bg-gold-200'
                        : 'bg-bone-200/60'
                  }`}
                />
                {t.product.status[product.status]}
              </span>
            </m.div>

            {/* Sem estes botões a landing era beco sem saída. O do WhatsApp já leva
                a mensagem do app; o do site leva a origem (productSiteHref). */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {siteHref && (
                <a
                  href={siteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="site_produto"
                  data-produto={product.slug}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 text-body-sm font-medium text-ink-950 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
                  style={{ background: product.accent }}
                >
                  {locale === 'en' ? 'Visit' : 'Conhecer o'} {product.name} <span aria-hidden>↗</span>
                </a>
              )}
              <a
                href={whatsappHref(copy.ask)}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="contato_whatsapp"
                data-produto={product.slug}
                className={`inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 text-body-sm font-medium transition-colors ${
                  siteHref ? 'border border-bone-100/25 text-bone-100 hover:border-gold-300/60' : 'bg-bone-50 text-ink-950 hover:bg-gold-100'
                }`}
              >
                {t.vitrine.talk} <span aria-hidden>↗</span>
              </a>
            </m.div>
          </div>

          <m.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 70, damping: 18, delay: 0.35 }}
            className="relative mx-auto w-[17rem] sm:w-[19rem] lg:w-[21rem]"
          >
            <div
              aria-hidden
              className="absolute -inset-12 rounded-full opacity-40"
              style={{ background: `radial-gradient(circle, ${product.accent}2e 0%, transparent 68%)` }}
            />
            <IphoneFrame>{Screen ? <Screen /> : null}</IphoneFrame>
          </m.div>
        </div>
      </section>

      {/* ——— O que ele faz ——— */}
      <section className="px-6 py-20 sm:px-10 lg:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.35fr_0.65fr]">
          <m.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="font-display font-light text-h2 text-bone-50"
          >
            {t.product.whatItDoes}
          </m.h2>
          <div className="space-y-6">
            {copy.description.map((paragraph, i) => (
              <m.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                className="max-w-[62ch] text-body-lg leading-relaxed text-bone-200/75"
              >
                {paragraph}
              </m.p>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Capacidades + Engenharia ——— */}
      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-2">
          <div>
            <m.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: EASE }}
              className="font-mono text-eyebrow uppercase tracking-[0.3em] text-bone-200/60"
            >
              {t.product.capabilities}
            </m.p>
            <ul className="mt-7 space-y-0">
              {copy.capabilities.map((cap, i) => (
                <m.li
                  key={cap}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="flex gap-4 border-t border-bone-100/10 py-5"
                >
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: product.accent }} />
                  <span className="text-body text-bone-200/80">{cap}</span>
                </m.li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <div>
              <m.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: EASE }}
                className="font-mono text-eyebrow uppercase tracking-[0.3em] text-bone-200/60"
              >
                {t.product.engineering}
              </m.p>
              <m.blockquote
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                className="mt-6 border-l-2 pl-6 text-body leading-relaxed text-bone-200/75"
                style={{ borderColor: `${product.accent}66` }}
              >
                {copy.fact}
              </m.blockquote>
            </div>

            <div>
              <m.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: EASE }}
                className="font-mono text-eyebrow uppercase tracking-[0.3em] text-bone-200/60"
              >
                {t.product.stack}
              </m.p>
              <m.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-bone-100/12 px-3.5 py-1.5 font-mono text-micro text-bone-200/65"
                  >
                    {tech}
                  </span>
                ))}
              </m.div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Guias: páginas de busca do site do produto ———
          Link sem utm (evita cópias na busca) e sem nofollow, para o Google
          seguir; o clique vira guia_produto no Umami (ClickTracking lê data-evento). */}
      {guides.length > 0 && (
        <section aria-labelledby="guias" className="px-6 pb-24 sm:px-10 lg:pb-32">
          <div className="container-editorial grid gap-10 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <h2 id="guias" className="font-display font-light text-h2 text-bone-50">
                {locale === 'en' ? 'Guides' : 'Guias'}
              </h2>
              <p className="mt-3 text-body text-bone-200/60">
                {locale === 'en'
                  ? 'Practical answers on the product site, in Portuguese.'
                  : 'Respostas práticas no site do produto.'}
              </p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {guides.map((guide) => (
                <li key={guide.href} className="border-t border-bone-100/10">
                  <a
                    href={guide.href}
                    target="_blank"
                    rel="noopener"
                    hrefLang="pt-BR"
                    data-evento="guia_produto"
                    data-produto={product.slug}
                    className="group flex items-center justify-between gap-4 py-4 text-body text-bone-100/85 transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
                  >
                    {guide.label}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: product.accent }}
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ——— Navegação entre projetos ——— */}
      <nav aria-label={t.nav.portfolio} className="border-t border-bone-100/8 px-6 sm:px-10">
        <div className="container-editorial grid sm:grid-cols-2">
          <Link
            href={localeHref(`/portfolio/${prev.slug}/`)}
            className="group flex items-center gap-5 border-b border-bone-100/8 py-9 sm:border-b-0 sm:border-r sm:pr-10"
          >
            <span aria-hidden className="text-bone-200/40 transition-transform duration-300 group-hover:-translate-x-1">←</span>
            <AppIcon slug={prev.slug} size={44} />
            <span>
              <span className="block font-mono text-micro uppercase tracking-[0.2em] text-bone-200/60">{t.product.prev}</span>
              <span className="mt-1 block text-body font-medium text-bone-100 transition-colors group-hover:text-gold-200">{prev.name}</span>
            </span>
          </Link>
          <Link
            href={localeHref(`/portfolio/${next.slug}/`)}
            className="group flex items-center justify-end gap-5 py-9 text-right sm:pl-10"
          >
            <span>
              <span className="block font-mono text-micro uppercase tracking-[0.2em] text-bone-200/60">{t.product.next}</span>
              <span className="mt-1 block text-body font-medium text-bone-100 transition-colors group-hover:text-gold-200">{next.name}</span>
            </span>
            <AppIcon slug={next.slug} size={44} />
            <span aria-hidden className="text-bone-200/40 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </nav>

      <div className="border-t border-bone-100/8 px-6 py-10 text-center sm:px-10">
        <Link
          href={localeHref('/#portfolio')}
          className="font-mono text-caption uppercase tracking-[0.2em] text-bone-200/60 transition-colors hover:text-gold-200"
        >
          ◂ {t.product.backHome}
        </Link>
      </div>
    </article>
  );
}
