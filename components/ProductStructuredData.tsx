import type { Product } from '@/lib/products';
import type { Locale } from '@/lib/i18n/dictionary';
import { SITE_URL, absoluteUrl, localePath } from '@/lib/site';
import { TITULO_BUSCA } from '@/lib/titulos-busca';
import { APPLICATION_CATEGORY } from '@/components/StructuredData';

const OPERATING_SYSTEM: Record<Product['platform'], string> = {
  web: 'Web',
  mobile: 'iOS, Android',
  hybrid: 'Web, iOS, Android',
};

/**
 * JSON-LD de cada landing de produto. A home já descreve a organização, mas a
 * página do produto não dizia ao Google o que ela é: sem `mainEntity` o app não
 * tem página de referência própria, e sem `BreadcrumbList` a busca mostra a URL
 * crua em vez de "Strategile Company › Portfólio › Transcribr".
 */
export function ProductStructuredData({ product, locale }: { product: Product; locale: Locale }) {
  const copy = product.copy[locale];
  const pageUrl = absoluteUrl(localePath(locale, `/portfolio/${product.slug}/`));
  const appId = `${SITE_URL}/portfolio/${product.slug}/#app`;
  const isPt = locale === 'pt';

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: (isPt && TITULO_BUSCA[product.slug]) || `${product.name} — ${product.category[locale]}`,
      description: copy.essence,
      inLanguage: isPt ? 'pt-BR' : 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': appId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': appId,
      name: product.name,
      description: copy.essence,
      applicationCategory: APPLICATION_CATEGORY[product.slug] ?? 'BusinessApplication',
      // O aplicativo do SmartScan é só Android; no resto, a plataforma decide.
      operatingSystem: product.slug === 'smart-scan' ? 'Web, Android' : OPERATING_SYSTEM[product.platform],
      url: product.site ?? pageUrl,
      ...(product.site ? { sameAs: [product.site] } : {}),
      featureList: copy.capabilities,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strategile Company', item: absoluteUrl(localePath(locale, '/')) },
        {
          '@type': 'ListItem',
          position: 2,
          name: isPt ? 'Portfólio' : 'Portfolio',
          item: absoluteUrl(localePath(locale, '/portfolio/')),
        },
        { '@type': 'ListItem', position: 3, name: product.name, item: pageUrl },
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
