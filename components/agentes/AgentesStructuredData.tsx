import { dictionaries, type Locale } from '@/lib/i18n/dictionary';
import { SITE_URL, absoluteUrl, localePath } from '@/lib/site';

/**
 * JSON-LD da subpágina de agentes. As landings de produto já dizem ao Google o
 * que são; esta, que vende serviço, não dizia nada além da organização. O texto
 * vem do dicionário (pitch aprovado), sem preço nem número.
 */
export function AgentesStructuredData({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].agentes;
  const isPt = locale === 'pt';
  const pageUrl = absoluteUrl(localePath(locale, '/agentes/'));
  const serviceId = `${SITE_URL}/agentes/#service`;

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: copy.title,
      description: copy.lead,
      inLanguage: isPt ? 'pt-BR' : 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': serviceId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': serviceId,
      name: copy.kicker,
      serviceType: isPt ? 'Agentes de IA para empresas' : 'AI agents for companies',
      description: copy.pitch[0],
      url: pageUrl,
      areaServed: 'BR',
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strategile Company', item: absoluteUrl(localePath(locale, '/')) },
        { '@type': 'ListItem', position: 2, name: copy.kicker, item: pageUrl },
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger -- JSON-LD estático, sem entrada de usuário
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      }}
    />
  );
}
