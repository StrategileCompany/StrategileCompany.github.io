import { CONTACT_WHATSAPP } from '@/lib/site';

/** WhatsApp da vitrine, com a mensagem de quem chega pela página do SmartScan. */
export const SMARTSCAN_WHATSAPP = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(
  'Olá! Vi o SmartScan no site e quero conferir nota e estoque pelo celular na minha loja.',
)}`;

export const NO_DIA_A_DIA: [string, string][] = [
  [
    'A equipe confere a mesma nota junta',
    'Cada um bipa um lado da carga com o próprio celular e a contagem soma na hora, na tela de todos.',
  ],
  [
    'Conferência cega quando você quiser',
    'A quantidade da nota fica escondida, e quem confere conta o que chegou de verdade.',
  ],
  [
    'Contagem de estoque que não se perde',
    'A lista fica salva no aparelho. Se o celular desligar no meio, dá para continuar de onde parou.',
  ],
  [
    'Orçamento no corredor',
    'O vendedor bipa os produtos ao lado do cliente e o orçamento vai para o sistema da loja.',
  ],
  [
    'Etiqueta na hora',
    'Bipe o produto e imprima na impressora da loja, com o preço que está no seu sistema.',
  ],
];

/** Perguntas da página e do FAQPage do JSON-LD: a fonte é uma só. */
export const DUVIDAS_SMARTSCAN: [string, string][] = [
  ['Preciso comprar coletor de dados?', 'Não. A câmera do celular Android da equipe lê o código de barras.'],
  [
    'Funciona no iPhone?',
    'O aplicativo é para Android. Nos computadores da loja, o SmartScan abre pelo navegador e aceita leitor de mesa.',
  ],
  [
    'Preciso trocar o sistema da loja?',
    'Não. O SmartScan trabalha ligado ao sistema que você já usa. Diga no WhatsApp qual é, e respondemos se a ligação já existe ou o que ela exige.',
  ],
  [
    'E se a internet cair?',
    'O celular conversa com o servidor da loja pelo Wi-Fi interno. Para contar longe do sinal, dá para baixar o catálogo no aparelho antes.',
  ],
  [
    'Dá para conferir uma nota que ainda não foi lançada?',
    'Sim. A equipe conta na chegada, e o resultado é comparado quando a nota entra no sistema.',
  ],
];
