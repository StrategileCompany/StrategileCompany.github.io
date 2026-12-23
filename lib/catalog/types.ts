import type { Locale } from '../i18n/dictionary';

export type ProductStatus = 'production' | 'development' | 'concept';
export type ProductPlatform = 'mobile' | 'web' | 'hybrid';

export type ProductCopy = {
  /** Uma linha na língua de quem usa o app: aparece junto ao ícone e no hero da landing */
  tagline: string;
  /** Para quem é, sem o "Para": "donos de loja, compradores e gerentes" */
  audience: string;
  /** O que é, em 1 ou 2 frases concretas */
  essence: string;
  /** Parágrafos da landing (2, curtos) */
  description: string[];
  /** 3 capacidades concretas do produto */
  capabilities: string[];
  /** Um fato de engenharia que transmite profundidade */
  fact: string;
  /** Mensagem que já vai escrita no WhatsApp de quem se interessou por este app */
  ask: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Rótulo sob o ícone na tela inicial, quando o nome não cabe na coluna */
  homeLabel?: string;
  category: Record<Locale, string>;
  platform: ProductPlatform;
  status: ProductStatus;
  /** Cor de acento do produto: auras, detalhes, links na landing */
  accent: string;
  /** Gradiente do squircle do ícone, ignorado quando iconImage é 'bleed' */
  iconGradient: [string, string];
  /**
   * Ícone real do app, exportado do próprio projeto. Quando ausente, o ícone é
   * o glifo vetorial em AppIcon.tsx.
   * - 'bleed': a arte tem fundo próprio e preenche o squircle inteiro
   * - 'glyph': a arte é transparente e assenta sobre o iconGradient
   */
  iconImage?: { src: string; mode: 'bleed' | 'glyph' };
  copy: Record<Locale, ProductCopy>;
  stack: string[];
  /**
   * Site público do produto. Quando existe, a landing ganha o botão "Conhecer".
   * A origem (utm) é posta por productSiteHref, não aqui.
   */
  site?: string;
};
