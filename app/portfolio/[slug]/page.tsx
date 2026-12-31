import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getProductSlugs } from '@/lib/products';
import { ProductLanding } from '@/components/ProductLanding';
import { ProductStructuredData } from '@/components/ProductStructuredData';
import { AppIgrejaPage } from '@/components/appigreja/AppIgrejaPage';
import { DESCRICAO_APPIGREJA } from '@/lib/appigreja-venda';
import { absoluteUrl, alternatesFor, localePath } from '@/lib/site';
import { TITULO_BUSCA } from '@/lib/titulos-busca';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  // O Strategile tem página de vendas própria em app/portfolio/strategile/.
  return getProductSlugs()
    .filter((slug) => slug !== 'strategile')
    .map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};

  const path = `/portfolio/${product.slug}/`;
  const tituloBusca = TITULO_BUSCA[product.slug];
  const title = tituloBusca ?? `${product.name} — ${product.category.pt}`;
  const description = product.slug === 'app-igreja' ? DESCRICAO_APPIGREJA : product.copy.pt.essence;

  return {
    title: tituloBusca ? { absolute: tituloBusca } : title,
    description,
    alternates: alternatesFor('pt', path),
    // Sem este bloco a landing herdava o og:title, og:url e og:image da home —
    // compartilhar qualquer produto mostrava o card genérico da empresa.
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      url: absoluteUrl(localePath('pt', path)),
      siteName: 'Strategile Company',
      title: tituloBusca ?? `${title} · Strategile Company`,
      description,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: `${product.name} — Strategile Company` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} · Strategile Company`,
      description: product.copy.pt.tagline,
      images: ['/og.png'],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  return (
    <>
      <ProductStructuredData product={product} locale="pt" />
      {/* O AppIgreja tem página de vendas em português; em inglês segue a landing comum. */}
      {product.slug === 'app-igreja' ? <AppIgrejaPage /> : <ProductLanding product={product} />}
    </>
  );
}
