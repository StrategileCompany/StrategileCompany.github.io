import type { Metadata } from 'next';
import { ProductStructuredData } from '@/components/ProductStructuredData';
import { StrategilePage } from '@/components/strategile/StrategilePage';
import { getProductBySlug } from '@/lib/products';
import { absoluteUrl, alternatesFor, localePath } from '@/lib/site';

/**
 * Rota própria do Strategile, no mesmo endereço que a landing genérica usava:
 * quem já tem o link e o que o Google já indexou continuam valendo. O slug sai
 * do generateStaticParams de [slug]/page.tsx para o build não gerar os dois.
 */
const path = '/portfolio/strategile/';
const title = 'Strategile: sugestão de compra para redes de lojas';
const description =
  'Saiba quanto comprar de cada produto e o que trazer da loja onde está sobrando. O Strategile lê o sistema que você já usa. Teste a demonstração, sem cadastro.';

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor('pt', path),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: absoluteUrl(localePath('pt', path)),
    siteName: 'Strategile Company',
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Strategile Company' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

export default function StrategileRoute() {
  const product = getProductBySlug('strategile');
  return (
    <>
      {product && <ProductStructuredData product={product} locale="pt" />}
      <StrategilePage />
    </>
  );
}
