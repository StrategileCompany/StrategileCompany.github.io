import { CONTACT_WHATSAPP } from '@/lib/site';

/**
 * Página de busca "sistema sob medida" (só em português).
 *
 * Regra de conteúdo do PRODUTO.md: sem preço, sem nome de cliente, sem prazo
 * prometido, e só o que algum sistema da casa já faz. Cada exemplo aponta para a
 * landing do produto que sustenta a frase.
 */
export const SOB_MEDIDA_PATH = '/sistema-sob-medida/';

export const SINAIS: [string, string][] = [
  [
    'A mesma informação é digitada duas vezes',
    'O pedido entra no sistema, depois na planilha, depois no grupo do WhatsApp. Cada cópia é uma chance de erro.',
  ],
  [
    'O número só aparece no fim do mês',
    'Venda, estoque e margem existem no ERP, mas alguém precisa exportar e montar o relatório para a diretoria ver.',
  ],
  [
    'Só uma pessoa sabe como funciona',
    'A planilha tem fórmula que ninguém mexe. Quando quem criou sai de férias, a rotina para.',
  ],
  [
    'O sistema pronto não faz o que é só seu',
    'A regra de comissão, de repasse ou de conferência da sua empresa ficou de fora, e a equipe contorna à mão.',
  ],
];

export const EXEMPLOS: { titulo: string; texto: string; href: string; produto: string }[] = [
  {
    titulo: 'Telas de gestão em cima do ERP que você já usa',
    texto:
      'Venda, financeiro e estoque com os nomes e os cortes da sua diretoria. A leitura não altera nada no ERP.',
    href: '/portfolio/layer-one/',
    produto: 'Layer 1',
  },
  {
    titulo: 'Compra e transferência entre lojas',
    texto:
      'A sugestão de pedido sai da venda e do estoque de cada loja, e mostra o que dá para trazer de outra filial.',
    href: '/portfolio/strategile/',
    produto: 'Strategile',
  },
  {
    titulo: 'Aplicativo para quem trabalha longe da mesa',
    texto:
      'O celular da equipe confere nota, monta orçamento e imprime etiqueta. Se a internet falhar, sincroniza depois.',
    href: '/portfolio/smart-scan/',
    produto: 'SmartScan',
  },
  {
    titulo: 'Rotina que um agente de IA executa',
    texto: 'Um agente assume a tarefa repetida, cumpre todo dia e deixa registro do que decidiu.',
    href: '/agentes/',
    produto: 'Agentes de IA',
  },
];

/** Perguntas da página e do FAQPage do JSON-LD: a fonte é uma só. */
export const DUVIDAS: [string, string][] = [
  [
    'Quanto custa um sistema sob medida?',
    'Depende do que entra na primeira entrega. Por isso o escopo vem antes: você recebe por escrito o que será feito agora e o que fica para depois, e decide antes de qualquer código ser escrito.',
  ],
  [
    'Preciso trocar o ERP que já uso?',
    'Não necessariamente. Já construímos sistemas que leem o ERP da empresa sem alterar nada nele e entregam as telas que faltavam. Diga qual você usa na primeira mensagem.',
  ],
  [
    'Quando vale mais a pena um sistema pronto?',
    'Quando a sua rotina é igual à da maioria. Nota fiscal, folha e contabilidade costumam ser bem resolvidas por sistemas prontos. O sob medida compensa na parte que só existe na sua empresa.',
  ],
  [
    'Em quanto tempo vejo algo funcionando?',
    'Trabalhamos com entregas curtas, com o sistema rodando a cada etapa. O prazo da primeira sai junto com o escopo.',
  ],
  [
    'Dá para começar de uma planilha?',
    'Dá, e costuma ser um bom começo: a planilha já mostra quais dados importam e quais regras a equipe segue.',
  ],
];

export const PROBLEMAS = [
  'Digitação repetida',
  'Relatórios da diretoria',
  'Compra e estoque',
  'Equipe na rua ou no balcão',
  'Atendimento ao cliente',
  'Outro',
] as const;

export const HOJE = ['Planilha', 'Um ERP', 'Papel e WhatsApp', 'Vários sistemas soltos'] as const;

/** Mensagem do WhatsApp montada com o que a pessoa marcou. */
export function mensagemSobMedida(problema?: string, hoje?: string): string {
  const linhas = ['Olá! Vim pelo site e quero falar sobre um sistema sob medida.'];
  if (problema === 'Outro') linhas.push('O que mais atrapalha não está na lista. Explico aqui na conversa.');
  else if (problema) linhas.push(`O que mais atrapalha: ${problema.toLowerCase()}.`);
  if (hoje) linhas.push(`Hoje usamos: ${hoje === 'Um ERP' ? 'um ERP' : hoje === 'Papel e WhatsApp' ? 'papel e WhatsApp' : hoje.toLowerCase()}.`);
  return linhas.join('\n');
}

export function whatsappSobMedida(problema?: string, hoje?: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(mensagemSobMedida(problema, hoje))}`;
}
