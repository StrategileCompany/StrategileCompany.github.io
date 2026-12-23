import { products } from '@/lib/products';
import { CONTACT_EMAIL, CONTACT_WHATSAPP, SITE_URL, absoluteUrl } from '@/lib/site';

/**
 * Categoria schema.org de cada app. O padrão é BusinessApplication (sistemas de
 * empresa); os apps de consumo ganham a categoria em que a loja os coloca, para
 * o Google não ler Transcribr, Checkolino e Rotina Infantil como software B2B.
 */
export const APPLICATION_CATEGORY: Record<string, string> = {
  transcribr: 'UtilitiesApplication',
  checkolino: 'LifestyleApplication',
  'rotina-infantil': 'LifestyleApplication',
  tantagrana: 'FinanceApplication',
  consultoria: 'FinanceApplication',
  'limpa-dever': 'EducationalApplication',
  'bip-tv': 'EntertainmentApplication',
  '2afinder': 'ShoppingApplication',
};

/**
 * JSON-LD da organização e do site. Serve tanto para o rich result de marca no
 * Google quanto para agentes de IA que leem a página como dado, não como layout.
 * Quando o app tem site próprio, `sameAs` diz ao Google que a página do
 * portfólio e o site do app são a mesma coisa, o que passa autoridade da
 * vitrine para o site que converte.
 */
export function StructuredData() {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Strategile Company',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: `+${CONTACT_WHATSAPP}`,
      logo: absoluteUrl('/og.png'),
      image: absoluteUrl('/og.png'),
      description:
        'Consultoria, desenvolvimento de software sob medida e IA aplicada para automatizar processos e profissionalizar operações de empresas de vários setores.',
      areaServed: 'BR',
      address: { '@type': 'PostalAddress', addressCountry: 'BR' },
      knowsAbout: [
        'Software sob medida',
        'Automação de processos',
        'Integração com ERP',
        'Aplicativos mobile offline-first',
        'IA aplicada a dados corporativos',
      ],
      makesOffer: products.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: p.name,
          applicationCategory: APPLICATION_CATEGORY[p.slug] ?? 'BusinessApplication',
          description: p.copy.pt.essence,
          url: absoluteUrl(`/portfolio/${p.slug}/`),
          ...(p.site ? { sameAs: [p.site] } : {}),
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Strategile Company',
      inLanguage: ['pt-BR', 'en'],
      publisher: { '@id': `${SITE_URL}/#organization` },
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
