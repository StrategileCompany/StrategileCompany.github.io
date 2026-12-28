/**
 * Título de busca de cada landing em português: primeiro o que a pessoa digita
 * no Google, depois o nome do app. Quem ainda não conhece o produto não procura
 * pelo nome dele. Vai inteiro para o <title>, sem o sufixo da empresa, para caber
 * nos cerca de 60 caracteres que a busca mostra.
 *
 * Só entra termo que a landing sustenta. Slug sem título aqui segue com
 * "Nome — categoria". O Strategile tem rota e título próprios.
 */
export const TITULO_BUSCA: Record<string, string> = {
  'smart-scan': 'Coletor de estoque no celular para lojas · SmartScan',
  'layer-one': 'Telas de gestão ligadas ao ERP da empresa · Layer 1',
  xpid: 'App de vendas e fiado para autônomos · Xpid',
  '2afinder': 'Comparador de preços para compras online · 2aFinder',
  atendalis: 'Agenda para clínicas, salões e barbearias · Atendalis',
  tamarkado: 'Agenda para equipes, com aviso no WhatsApp · TaMarkado',
  'app-igreja': 'Sistema para igrejas: membros e tesouraria · AppIgreja',
  passland: 'Inscrição e credenciamento de eventos · passLand',
  consultoria: 'Diagnóstico financeiro para empresas · ConsultorIA',
  prumo: 'Mapeamento de processos para empresas · Prumo',
  transcribr: 'Gravar e transcrever reunião com IA · Transcribr',
  checkolino: 'App de tarefas e mesada para crianças · Checkolino',
  'rotina-infantil': 'App de rotina visual para crianças · Rotina Infantil',
  'limpa-dever': 'Limpar atividade escolar para imprimir · Limpa Dever',
  tantagrana: 'Controle de gastos por voz ou texto · TantaGrana',
};
