import type { Metadata } from 'next';
import { SobMedidaPage } from '@/components/sob-medida/SobMedidaPage';
import { SITE_URL, absoluteUrl } from '@/lib/site';
import { DUVIDAS, SOB_MEDIDA_PATH } from '@/lib/sob-medida';

const url = absoluteUrl(SOB_MEDIDA_PATH);
const title = 'Sistema sob medida para empresas';
const description =
  'Desenvolvimento de sistema sob medida: telas de gestão, aplicativos, automação e integração com o ERP que você já usa. Escopo por escrito antes de começar.';

/** Só em português: sem par em inglês, a página não declara hreflang. */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url,
    siteName: 'Strategile Company',
    title: `${title} · Strategile Company`,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Strategile Company' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: title,
      serviceType: 'Desenvolvimento de software sob medida',
      description,
      url,
      areaServed: 'BR',
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: DUVIDAS.map(([pergunta, resposta]) => ({
        '@type': 'Question',
        name: pergunta,
        acceptedAnswer: { '@type': 'Answer', text: resposta },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strategile Company', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    },
  ],
};

export default function SobMedidaRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- JSON-LD estático, sem entrada de usuário
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SobMedidaPage />
    </>
  );
}
