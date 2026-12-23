/**
 * Conta da demonstração da página do Strategile.
 *
 * É a mesma regra da tela de Pedidos do produto, em versão curta:
 *   precisa  = venda por dia × dias até a próxima compra − estoque − a caminho
 *   sobra    = estoque da outra loja − o que ela mesma vende no período
 *   comprar  = precisa − o que vem de transferência
 *
 * Tudo aqui é inventado: lojas, produtos, marcas, quantidades e preços. Dado de
 * cliente real não entra neste arquivo.
 */

export const PERIODOS = [15, 30, 45] as const;
export type Periodo = (typeof PERIODOS)[number];

export type ProdutoDemo = {
  id: string;
  nome: string;
  /** Unidade no plural curto, como aparece na linha ("un.", "sacos") */
  unidade: string;
  vendaPorDia: number;
  estoque: number;
  aCaminho: number;
  /** Quanto o botão − / + muda por toque */
  passo: number;
  /** Uma marca, ou similares que atendem à mesma procura */
  marcas: { nome: string; custo: number }[];
  /** Outra loja da rede com o mesmo produto */
  outraLoja?: { nome: string; estoque: number; vendaPorDia: number };
};

export const PRODUTOS_DEMO: ProdutoDemo[] = [
  {
    id: 'disjuntor',
    nome: 'Disjuntor bipolar 32 A',
    unidade: 'un.',
    vendaPorDia: 3,
    estoque: 14,
    aCaminho: 0,
    passo: 5,
    marcas: [{ nome: 'Marca única', custo: 34.9 }],
    outraLoja: { nome: 'Loja Praia', estoque: 64, vendaPorDia: 0.4 },
  },
  {
    id: 'argamassa',
    nome: 'Argamassa AC-III 20 kg',
    unidade: 'sacos',
    vendaPorDia: 9.6,
    estoque: 96,
    aCaminho: 48,
    passo: 10,
    marcas: [{ nome: 'Marca única', custo: 26.4 }],
  },
  {
    id: 'veda-rosca',
    nome: 'Fita veda-rosca 50 m',
    unidade: 'un.',
    vendaPorDia: 4,
    estoque: 22,
    aCaminho: 0,
    passo: 5,
    marcas: [
      { nome: 'Marca A', custo: 7.8 },
      { nome: 'Marca B', custo: 5.9 },
    ],
  },
  {
    id: 'tinta',
    nome: 'Tinta acrílica branca 18 L',
    unidade: 'latas',
    vendaPorDia: 0.5,
    estoque: 41,
    aCaminho: 0,
    passo: 1,
    marcas: [{ nome: 'Marca única', custo: 289 }],
  },
];

export type Conta = {
  venda: number;
  precisa: number;
  sobra: number;
  transferir: number;
  sugestao: number;
};

export function calcular(p: ProdutoDemo, dias: number, usarTransferencia: boolean): Conta {
  const venda = Math.ceil(p.vendaPorDia * dias);
  const precisa = Math.max(0, venda - p.estoque - p.aCaminho);
  const sobra = p.outraLoja
    ? Math.max(0, Math.floor(p.outraLoja.estoque - p.outraLoja.vendaPorDia * dias))
    : 0;
  const transferir = usarTransferencia ? Math.min(precisa, sobra) : 0;
  return { venda, precisa, sobra, transferir, sugestao: precisa - transferir };
}

/** Por quantos dias a loja fica abastecida depois da compra e da transferência. */
export function diasDeCobertura(p: ProdutoDemo, comprar: number, transferir: number): number {
  return Math.floor((p.estoque + p.aCaminho + transferir + comprar) / p.vendaPorDia);
}

/** Formata à mão para o HTML gerado no build e o navegador escreverem igual. */
export function reais(valor: number): string {
  const [inteiro, centavos] = valor.toFixed(2).split('.');
  return `R$ ${inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${centavos}`;
}

export function numero(valor: number): string {
  return String(valor).replace('.', ',');
}
