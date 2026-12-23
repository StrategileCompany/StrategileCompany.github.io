import { CONTACT_WHATSAPP } from './site';
import type { Locale } from './i18n/dictionary';

/**
 * A tela inicial da vitrine: 14 ícones na grade e 4 na dock. As duas últimas
 * casas da quarta linha são o convite "o próximo pode ser o seu". Todo slug de
 * lib/products.ts precisa estar em uma das duas listas.
 */
export const HOME_APPS = [
  'atendalis',
  'app-igreja',
  'roteiro-temporada',
  'consultoria',
  'smart-scan',
  'tamarkado',
  'passland',
  'prumo',
  'checkolino',
  'rotina-infantil',
  'bip-tv',
  'limpa-dever',
  '2afinder',
  'tantagrana',
];
export const DOCK_APPS = ['strategile', 'xpid', 'layer-one', 'transcribr'];

/** Ordem em que o celular do computador abre os apps sozinho, até alguém mexer. */
export const TOUR = ['atendalis', 'strategile', 'limpa-dever', 'app-igreja', 'consultoria', 'bip-tv', 'xpid', 'passland'];

type SegmentCopy = {
  /** Rótulo curto da pílula no topo: "Tenho uma loja" */
  chip: string;
  kicker: string;
  title: string;
  body: string;
  action: string;
  ask: string;
};

export type Segment = { id: string; apps: string[]; copy: Record<Locale, SegmentCopy> };

/** Quem pode comprar cada sistema, na língua de cada um. */
export const segments: Segment[] = [
  {
    id: 'lojas',
    apps: ['strategile', 'smart-scan', 'layer-one'],
    copy: {
      pt: {
        chip: 'Loja ou rede',
        kicker: 'Para lojas e redes',
        title: 'Compre certo, reponha a tempo e saiba quem vendeu.',
        body: 'Uma filial com estoque parado, outra sem o item para vender. Nossos sistemas leem o ERP que a loja já usa e mostram o que comprar, o que transferir e como está a meta de cada vendedor.',
        action: 'Falar sobre a minha loja',
        ask: 'Olá! Vim pelo site. Tenho uma loja e quero saber mais sobre os sistemas para varejo.',
      },
      en: {
        chip: 'Store or chain',
        kicker: 'For stores and chains',
        title: 'Buy right, restock on time and know who sold.',
        body: 'One branch with idle stock, another without the item to sell. Our systems read the ERP your store already uses and show what to buy, what to transfer and how each salesperson is doing against target.',
        action: 'Talk about my store',
        ask: 'Hi! I came from the site. I own a store and would like to know more about the retail systems.',
      },
    },
  },
  {
    id: 'saloes-clinicas',
    apps: ['atendalis', 'tamarkado'],
    copy: {
      pt: {
        chip: 'Salão ou clínica',
        kicker: 'Para salões, barbearias e clínicas',
        title: 'Sua agenda em dia, mesmo com as mãos ocupadas.',
        body: 'O cliente marca pelo link ou pelo QR Code do balcão. Você aceita por voz, acompanha a fila na TV da recepção e avisa pelo WhatsApp com a mensagem já escrita.',
        action: 'Falar sobre a minha agenda',
        ask: 'Olá! Vim pelo site. Tenho um salão ou clínica e quero saber mais sobre os sistemas de agenda.',
      },
      en: {
        chip: 'Salon or clinic',
        kicker: 'For salons, barbershops and clinics',
        title: 'Your schedule on track, even with your hands busy.',
        body: 'Clients book through a link or the QR code on the counter. You accept by voice, follow the queue on the waiting-room TV and notify them on WhatsApp with the message already written.',
        action: 'Talk about my schedule',
        ask: 'Hi! I came from the site. I run a salon or clinic and would like to know more about the booking systems.',
      },
    },
  },
  {
    id: 'vendedores',
    apps: ['xpid'],
    copy: {
      pt: {
        chip: 'Vendo por conta própria',
        kicker: 'Para quem vende por conta própria',
        title: 'Venda, receba e saiba quanto sobrou.',
        body: 'Anote a venda na porta do cliente, com ou sem internet. O fiado fica registrado com data, o estoque baixa sozinho e o lucro aparece já descontado o que você pagou na mercadoria.',
        action: 'Falar sobre as minhas vendas',
        ask: 'Olá! Vim pelo site. Vendo por conta própria e quero saber mais sobre o Xpid.',
      },
      en: {
        chip: 'I sell on my own',
        kicker: 'For independent sellers',
        title: 'Sell, get paid and know what was left.',
        body: 'Note the sale at the customer’s door, with or without internet. Store credit is recorded with a date, stock goes down on its own and profit appears after what you paid for the goods.',
        action: 'Talk about my sales',
        ask: 'Hi! I came from the site. I sell on my own and would like to know more about Xpid.',
      },
    },
  },
  {
    id: 'temporada',
    apps: ['roteiro-temporada'],
    copy: {
      pt: {
        chip: 'Imóveis de temporada',
        kicker: 'Para quem administra imóveis de temporada',
        title: 'Cada reserva dividida, cada proprietário informado.',
        body: 'As reservas do Airbnb e do Booking entram sozinhas. O sistema calcula a parte do gestor, do proprietário e da limpeza, e no fechamento mostra quem deve para quem.',
        action: 'Falar sobre os meus imóveis',
        ask: 'Olá! Vim pelo site. Administro imóveis de temporada e quero saber mais sobre o Roteiro.',
      },
      en: {
        chip: 'Vacation rentals',
        kicker: 'For vacation rental managers',
        title: 'Every booking split, every owner informed.',
        body: 'Airbnb and Booking reservations arrive on their own. The system works out the share of the manager, the owner and the cleaner, and at closing time shows who owes whom.',
        action: 'Talk about my properties',
        ask: 'Hi! I came from the site. I manage vacation rentals and would like to know more about Roteiro.',
      },
    },
  },
  {
    id: 'igrejas-eventos',
    apps: ['app-igreja', 'passland'],
    copy: {
      pt: {
        chip: 'Igreja ou evento',
        kicker: 'Para igrejas e organizadores de eventos',
        title: 'Mais tempo para cuidar de pessoas.',
        body: 'Membros, tesouraria e agenda em um só lugar, com prestação de contas clara para a diretoria. No congresso ou no retiro, inscrição, credencial e entrada por QR Code.',
        action: 'Falar sobre a nossa igreja ou evento',
        ask: 'Olá! Vim pelo site e gostaria de saber mais sobre os sistemas para igrejas e eventos.',
      },
      en: {
        chip: 'Church or event',
        kicker: 'For churches and event organisers',
        title: 'More time to look after people.',
        body: 'Members, treasury and calendar in one place, with clear accountability to the board. At the conference or retreat, sign-up, accreditation and entry by QR code.',
        action: 'Talk about our church or event',
        ask: 'Hi! I came from the site and would like to know more about the systems for churches and events.',
      },
    },
  },
  {
    id: 'empresas',
    apps: ['consultoria', 'layer-one', 'prumo', 'transcribr'],
    copy: {
      pt: {
        chip: 'Empresa ou consultoria',
        kicker: 'Para donos de empresa e consultorias',
        title: 'Decida olhando para o número certo.',
        body: 'O DRE vira diagnóstico com plano de ação. O ERP ganha telas que a diretoria entende. O processo vira mapa, e a reunião termina com as tarefas anotadas e um responsável para cada uma.',
        action: 'Falar sobre a minha empresa',
        ask: 'Olá! Vim pelo site. Quero saber mais sobre os sistemas de gestão para a minha empresa.',
      },
      en: {
        chip: 'Company or consultancy',
        kicker: 'For business owners and consultancies',
        title: 'Decide by looking at the right number.',
        body: 'The income statement becomes a diagnosis with an action plan. The ERP gets screens management understands. The process becomes a map, and the meeting ends with tasks noted and an owner for each.',
        action: 'Talk about my company',
        ask: 'Hi! I came from the site. I would like to know more about the management systems for my company.',
      },
    },
  },
  {
    id: 'familias',
    apps: ['checkolino', 'rotina-infantil', 'bip-tv', 'limpa-dever'],
    copy: {
      pt: {
        chip: 'Família ou escola',
        kicker: 'Para famílias e professores',
        title: 'Menos cobrança em casa, mais autonomia para a criança.',
        body: 'Ela vê o que tem para hoje, conclui e acompanha a própria recompensa. Você escolhe os desenhos que passam na TV e imprime de novo a atividade que já foi respondida.',
        action: 'Falar sobre os apps de família',
        ask: 'Olá! Vim pelo site e quero saber mais sobre os aplicativos para famílias.',
      },
      en: {
        chip: 'Family or school',
        kicker: 'For families and teachers',
        title: 'Less nagging at home, more autonomy for your child.',
        body: 'They see what today holds, finish it and follow their own reward. You choose the cartoons that play on TV and print again the worksheet that was already filled in.',
        action: 'Talk about the family apps',
        ask: 'Hi! I came from the site and would like to know more about the family apps.',
      },
    },
  },
  {
    id: 'pessoal',
    apps: ['tantagrana', '2afinder'],
    copy: {
      pt: {
        chip: 'Uso pessoal',
        kicker: 'Para o seu dinheiro',
        title: 'Saiba para onde foi e compre melhor na próxima.',
        body: 'Fale o gasto e ele entra na conta certa. Na hora de comprar, veja o preço de agora, o histórico dos últimos noventa dias e o quanto confiar em cada loja.',
        action: 'Falar sobre estes apps',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o TantaGrana e o 2aFinder.',
      },
      en: {
        chip: 'Personal use',
        kicker: 'For your own money',
        title: 'Know where it went and buy better next time.',
        body: 'Say the expense and it lands in the right account. When shopping, see the current price, the last ninety days of history and how far to trust each store.',
        action: 'Talk about these apps',
        ask: 'Hi! I came from the site and would like to know more about TantaGrana and 2aFinder.',
      },
    },
  },
];

export function whatsappHref(text: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
