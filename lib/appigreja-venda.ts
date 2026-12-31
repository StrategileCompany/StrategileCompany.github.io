import { CONTACT_WHATSAPP } from '@/lib/site';

/**
 * Página de vendas do AppIgreja (só em português), para pastor e tesoureiro.
 *
 * O site do produto (appigreja.com) monta o texto no navegador: quem lê a página
 * sem executar JavaScript recebe só o título e a descrição. Aqui o conteúdo sai
 * pronto no HTML. Regra de conteúdo: só o que o produto já faz, sem preço, sem
 * nome de igreja e sem resultado que não foi medido.
 */
export const APPIGREJA_WHATSAPP = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(
  'Olá! Vi o AppIgreja no site e quero conhecer para a minha igreja.',
)}`;

export const DESCRICAO_APPIGREJA =
  'Sistema para igrejas com dízimos e ofertas, membros, agenda, escalas e aplicativo para cada membro. Lance um culto de exemplo e veja a conta pronta, sem cadastro.';

export const NA_SEMANA: [string, string][] = [
  [
    'O culto lançado já vira tesouraria',
    'Dízimos e ofertas entram separados em PIX e dinheiro, e cada valor vai para a conta certa da igreja.',
  ],
  [
    'O mês fechado fica protegido',
    'Depois de conferido, o período não muda por engano. O relatório sai pronto para imprimir e levar à assembleia.',
  ],
  [
    'A secretaria acha cada membro',
    'Foto, cargo e situação de cada pessoa num cadastro só, com aviso quando há ficha repetida.',
  ],
  [
    'A escala não depende do grupo',
    'Cada voluntário vê no aplicativo quando serve. Se a igreja pedir confirmação, ele responde por lá.',
  ],
  [
    'O membro acompanha pelo celular',
    'Agenda e dados para ofertar por PIX. Nos planos com o aplicativo completo, também devocional, pedidos de oração e carteirinha com QR Code.',
  ],
];

/** Perguntas da página e do FAQPage do JSON-LD: a fonte é uma só. */
export const DUVIDAS_APPIGREJA: [string, string][] = [
  [
    'Quanto custa?',
    'O valor acompanha o tamanho da igreja e os recursos que ela vai usar. Conte no WhatsApp quantos membros são e respondemos com a proposta.',
  ],
  [
    'O tesoureiro é voluntário. Ele vai conseguir usar?',
    'O lançamento é por culto: ele preenche os valores, e o sistema soma e registra na conta. As categorias de dízimos, ofertas e despesas já vêm criadas.',
  ],
  [
    'O aplicativo funciona no iPhone e no Android?',
    'Sim, está na App Store e no Google Play. Quem não consegue instalar acessa as mesmas telas pelo navegador do celular.',
  ],
  [
    'Todo mundo enxerga as finanças?',
    'Não. Pastor, tesoureiro, secretaria e membro têm acessos diferentes, e cada um vê só o que cabe à sua função.',
  ],
  [
    'Serve para uma convenção com várias igrejas?',
    'Serve. Cada igreja cuida do próprio cadastro, tesouraria e agenda, e a sede acompanha as filiadas no mesmo sistema.',
  ],
];
