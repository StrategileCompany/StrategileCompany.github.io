import { comercio } from './catalog/comercio';
import { familia } from './catalog/familia';
import { servicos } from './catalog/servicos';
import type { Product } from './catalog/types';

export type { Product, ProductCopy, ProductPlatform, ProductStatus } from './catalog/types';

/** O catálogo, na ordem em que /portfolio e a navegação entre projetos o percorrem. */
export const products: Product[] = [...comercio, ...servicos, ...familia];

/** Endereço do site do produto com a origem marcada, para o painel de
 *  crescimento separar as visitas que o portfólio manda a cada app. */
export function productSiteHref(product: Product): string | undefined {
  if (!product.site) return undefined;
  const url = new URL(product.site);
  url.searchParams.set('utm_source', 'strategilecompany');
  url.searchParams.set('utm_medium', 'portfolio');
  url.searchParams.set('utm_campaign', product.slug);
  return url.toString();
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getAdjacentProducts(slug: string): { prev: Product; next: Product } {
  const idx = products.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = products[(safeIdx - 1 + products.length) % products.length];
  const next = products[(safeIdx + 1) % products.length];
  return { prev, next };
}
