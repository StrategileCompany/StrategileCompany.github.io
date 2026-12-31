/**
 * Conta do culto para a demonstração da página do AppIgreja. Os valores são em
 * centavos, para a soma não errar no arredondamento.
 *
 * Redízima de 10% e missões de 7% sobre dízimos e ofertas são os percentuais que
 * o produto sugere (Despesas Proporcionais); lá cada igreja ajusta os seus.
 */
export const CAMPOS = [
  { id: 'dizimoPix', grupo: 'Dízimos', forma: 'PIX' },
  { id: 'dizimoDinheiro', grupo: 'Dízimos', forma: 'Dinheiro' },
  { id: 'ofertaPix', grupo: 'Ofertas', forma: 'PIX' },
  { id: 'ofertaDinheiro', grupo: 'Ofertas', forma: 'Dinheiro' },
] as const;

export type Culto = Record<(typeof CAMPOS)[number]['id'], number>;

export const CULTO_EXEMPLO: Culto = {
  dizimoPix: 184000,
  dizimoDinheiro: 62000,
  ofertaPix: 31550,
  ofertaDinheiro: 27425,
};

export const REDIZIMA = 10;
export const MISSOES = 7;

export function fecharCulto(c: Culto) {
  const total = c.dizimoPix + c.dizimoDinheiro + c.ofertaPix + c.ofertaDinheiro;
  return {
    total,
    pix: c.dizimoPix + c.ofertaPix,
    dinheiro: c.dizimoDinheiro + c.ofertaDinheiro,
    redizima: Math.round((total * REDIZIMA) / 100),
    missoes: Math.round((total * MISSOES) / 100),
  };
}

/**
 * Como no aplicativo do banco: cada algarismo entra pela direita, a partir dos
 * centavos. Cheio (999.999,99), o campo ignora o que vier depois; cortar pela
 * esquerda trocaria o valor sem avisar.
 */
export function lerCentavos(texto: string): number {
  return Number(texto.replace(/\D/g, '').replace(/^0+/, '').slice(0, 8)) || 0;
}

export function semSimbolo(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const reais = (centavos: number) => `R$\u00a0${semSimbolo(centavos)}`;
