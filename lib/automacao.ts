import { CONTACT_WHATSAPP } from '@/lib/site';

/**
 * Página de busca "automação de processos" (só em português), com a conta de
 * horas gastas em tarefa manual.
 *
 * Mesma regra de conteúdo da página de sistema sob medida: sem preço, sem nome
 * de cliente, sem economia prometida. A conta usa só os números de quem
 * preenche, e a tela diz que ela mostra o tempo gasto hoje, não o que será
 * economizado.
 */
export const AUTOMACAO_PATH = '/automacao-de-processos/';

/** 12 meses de 21 dias úteis: média redonda, dita na tela. */
export const DIAS_UTEIS_ANO = 252;
export const DIAS_UTEIS_MES = 21;

export type Conta = { pessoas: number; minutos: number; custoHora: number };

export const LIMITES = { pessoas: 500, minutos: 600, custoHora: 1000 } as const;

/** Número como se escreve no Brasil: "7,5", "35.50", "1.000" e "1.234,50". Vazio ou inválido vira 0. */
export function lerNumero(texto: string): number {
  const comMilhar = texto.includes(',') || /^\d{1,3}(\.\d{3})+$/.test(texto);
  const n = Number.parseFloat((comMilhar ? texto.replace(/\./g, '') : texto).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

/**
 * O campo guarda o que a pessoa digitou, sem letra nem zero à esquerda, até o
 * limite. A vírgula fica: apagada, ela transformaria "1,5" em 15.
 */
export function limparNumero(texto: string, max: number): string {
  const limpo = texto.replace(/[^\d.,]/g, '').replace(/^0+(?=\d)/, '');
  return lerNumero(limpo) > max ? String(max) : limpo;
}

export function calcular({ pessoas, minutos, custoHora }: Conta) {
  const horasDia = (pessoas * minutos) / 60;
  const horasMes = Math.round(horasDia * DIAS_UTEIS_MES);
  const horasAno = Math.round(horasDia * DIAS_UTEIS_ANO);
  return { horasMes, horasAno, custoAno: Math.round(horasDia * DIAS_UTEIS_ANO * custoHora) };
}

export const TAREFAS = [
  'Digitar pedido ou nota',
  'Montar relatório',
  'Conferir estoque',
  'Cobrar e dar baixa',
  'Responder cliente',
  'Outra',
] as const;

const numero = (n: number) => n.toLocaleString('pt-BR');

/** "63 horas por mês"; tarefa curta demais para dar 1 hora não some da conta. */
export function horasPorMes(horasMes: number): string {
  if (horasMes < 1) return 'menos de 1 hora por mês';
  return `${numero(horasMes)} ${horasMes === 1 ? 'hora' : 'horas'} por mês`;
}

export function mensagemAutomacao(conta: Conta, tarefa?: string): string {
  const { horasMes, horasAno } = calcular(conta);
  const linhas = ['Olá! Vim pelo site e quero automatizar uma tarefa da empresa.'];
  if (tarefa && tarefa !== 'Outra') linhas.push(`A tarefa: ${tarefa.toLowerCase()}.`);
  if (horasAno > 0) {
    const quem = `${numero(conta.pessoas)} ${conta.pessoas < 2 ? 'pessoa' : 'pessoas'}`;
    const tempo = `${numero(conta.minutos)} ${conta.minutos < 2 ? 'minuto' : 'minutos'} por dia${conta.pessoas > 1 ? ' cada' : ''}`;
    linhas.push(`Hoje: ${quem}, ${tempo}, ${horasMes > 0 ? 'cerca de ' : ''}${horasPorMes(horasMes)}.`);
  }
  return linhas.join('\n');
}

export function whatsappAutomacao(conta: Conta, tarefa?: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(mensagemAutomacao(conta, tarefa))}`;
}

/** Cada par sai de um sistema que a casa já tem em produção. */
export const ANTES_DEPOIS: { antes: string; depois: string; href: string; produto: string }[] = [
  {
    antes: 'O comprador monta o pedido olhando loja por loja na planilha.',
    depois: 'A sugestão sai da venda e do estoque do ERP, e mostra o que dá para trazer de outra filial.',
    href: '/portfolio/strategile/',
    produto: 'Strategile',
  },
  {
    antes: 'A mercadoria chega e alguém confere a nota no papel.',
    depois: 'A equipe bipa com o próprio celular, a contagem soma na hora e um som avisa o que não está na nota.',
    href: '/portfolio/smart-scan/',
    produto: 'SmartScan',
  },
  {
    antes: 'O relatório da diretoria é exportado e montado todo mês.',
    depois: 'Venda, financeiro e estoque ficam em telas próprias, lidas direto do ERP, sem alterar nada nele.',
    href: '/portfolio/layer-one/',
    produto: 'Layer 1',
  },
  {
    antes: 'Depois da reunião, alguém escreve a ata de memória.',
    depois: 'A conversa gravada vira texto, resumo e lista de tarefas.',
    href: '/portfolio/transcribr/',
    produto: 'Transcribr',
  },
];

export const POR_ONDE_COMECAR: [string, string][] = [
  ['Acontece todo dia ou toda semana', 'Tarefa rara devolve pouco tempo, mesmo quando é chata.'],
  ['Segue sempre a mesma regra', 'Se dá para explicar em cinco frases, dá para um sistema executar.'],
  ['Os dados já estão em algum lugar', 'ERP, planilha ou formulário. Se só existem na cabeça de alguém, o primeiro passo é registrar.'],
  ['Um erro ali custa caro', 'Preço, estoque e cobrança errados aparecem no caixa. Comece por eles.'],
];

/** Perguntas da página e do FAQPage do JSON-LD: a fonte é uma só. */
export const DUVIDAS_AUTOMACAO: [string, string][] = [
  [
    'O que é automação de processos?',
    'É passar para um sistema a tarefa repetida que hoje alguém faz à mão, como digitar pedido, juntar relatório ou conferir nota. A pessoa deixa de executar e passa a conferir o que saiu da regra.',
  ],
  [
    'Preciso trocar o sistema que a empresa usa?',
    'Não necessariamente. Já construímos sistemas que leem o ERP da empresa sem alterar nada nele. Diga qual você usa na primeira mensagem.',
  ],
  [
    'Quanto custa automatizar um processo?',
    'Depende da tarefa e dos sistemas que ela envolve. Você recebe por escrito o que entra na primeira entrega e decide antes de qualquer código ser escrito.',
  ],
  [
    'Automação precisa de inteligência artificial?',
    'Muitas vezes, não. Quando a regra é fixa, um sistema comum resolve e é mais fácil de conferir. A IA ajuda quando a entrada é texto, áudio ou conversa.',
  ],
  [
    'A calculadora mostra quanto vou economizar?',
    'Não. Ela mostra quanto tempo a tarefa ocupa hoje, com os seus números. Quanto dá para automatizar depende da tarefa, e isso sai no diagnóstico.',
  ],
];
