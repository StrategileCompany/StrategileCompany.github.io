import type { Metadata } from 'next';
import { ProductStructuredData } from '@/components/ProductStructuredData';
import { SmartScanPage } from '@/components/smartscan/SmartScanPage';
import { getProductBySlug } from '@/lib/products';
import { absoluteUrl, alternatesFor } from '@/lib/site';
import { DUVIDAS_SMARTSCAN } from '@/lib/smartscan-venda';
import { TITULO_BUSCA } from '@/lib/titulos-busca';

/** Rota própria no endereço da landing genérica, que segue valendo em inglês. */
const path = '/portfolio/smart-scan/';
const title = TITULO_BUSCA['smart-scan'];
const description =
  'Confira nota e conte estoque com o celular da equipe, sem comprar coletor. O SmartScan mostra o que falta e o que sobra. Teste a conferência, sem cadastro.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternatesFor('pt', path),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: absoluteUrl(path),
    siteName: 'Strategile Company',
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'SmartScan — Strategile Company' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${absoluteUrl(path)}#faq`,
  mainEntity: DUVIDAS_SMARTSCAN.map(([pergunta, resposta]) => ({
    '@type': 'Question',
    name: pergunta,
    acceptedAnswer: { '@type': 'Answer', text: resposta },
  })),
};

export default function SmartScanRoute() {
  const product = getProductBySlug('smart-scan');
  return (
    <>
      {product && <ProductStructuredData product={product} locale="pt" />}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- JSON-LD estático, sem entrada de usuário
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <SmartScanPage />
    </>
  );
}
