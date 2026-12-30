/**
 * Conferência de uma nota inventada, para a demonstração da página do SmartScan.
 * A regra é a do produto: soma o que foi bipado e compara com a nota.
 */
export type ItemNota = { id: string; nome: string; naNota: number };

export const NOTA: ItemNota[] = [
  { id: 'disjuntor', nome: 'Disjuntor 20 A', naNota: 2 },
  { id: 'veda-rosca', nome: 'Veda-rosca 18 mm', naNota: 3 },
  { id: 'fita', nome: 'Fita isolante 20 m', naNota: 1 },
];

/** Chegou no caminhão, mas não está na nota. */
export const FORA_DA_NOTA: ItemNota = { id: 'torneira', nome: 'Torneira de jardim', naNota: 0 };

/** Ordem em que as caixas saem do caminhão: falta um veda-rosca e sobra uma fita. */
export const CAIXAS = ['disjuntor', 'veda-rosca', 'fita', 'disjuntor', 'torneira', 'veda-rosca', 'fita'] as const;

export type Situacao = 'certo' | 'falta' | 'sobra' | 'fora';

export type Linha = ItemNota & { lido: number; situacao: Situacao; diferenca: number };

export function conferir(lidas: number): Linha[] {
  const bipadas = CAIXAS.slice(0, lidas);
  return [...NOTA, FORA_DA_NOTA]
    .map((item) => {
      const lido = bipadas.filter((id) => id === item.id).length;
      const situacao: Situacao =
        item.naNota === 0 ? 'fora' : lido === item.naNota ? 'certo' : lido < item.naNota ? 'falta' : 'sobra';
      return { ...item, lido, situacao, diferenca: Math.abs(lido - item.naNota) };
    })
    // O item fora da nota só existe na tela depois de bipado.
    .filter((linha) => linha.naNota > 0 || linha.lido > 0);
}

export function textoSituacao({ situacao, diferenca }: Pick<Linha, 'situacao' | 'diferenca'>): string {
  if (situacao === 'certo') return 'Confere';
  if (situacao === 'fora') return 'Não está na nota';
  if (situacao === 'falta') return `Falta ${diferenca}`;
  return `Sobra ${diferenca}`;
}
