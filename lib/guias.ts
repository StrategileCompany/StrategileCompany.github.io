/**
 * Páginas de busca do site de cada produto (em português). A landing as lista
 * em "Guias": é o caminho que o Google segue para achar essas páginas novas, e
 * quem chega pela vitrine vai direto ao assunto que procura. Os endereços ficam
 * sem utm de propósito, para não criar cópias da página na busca; o clique é
 * contado na landing como guia_produto. Página nova num app entra nesta lista.
 */
export const GUIDES: Record<string, { href: string; label: string }[]> = {
  atendalis: [
    { href: 'https://atendalis.blackfindr.com.br/clinicas', label: 'Agenda para clínica com recepção' },
    { href: 'https://atendalis.blackfindr.com.br/dentistas', label: 'Agenda para consultório odontológico' },
    { href: 'https://atendalis.blackfindr.com.br/estetica', label: 'Agenda para clínica de estética' },
    { href: 'https://atendalis.blackfindr.com.br/saloes', label: 'Agenda para salão de beleza com equipe' },
    { href: 'https://atendalis.blackfindr.com.br/manicures', label: 'Agenda para manicure e nail designer' },
    { href: 'https://atendalis.blackfindr.com.br/sobrancelhas', label: 'Agenda para sobrancelhas e cílios' },
    { href: 'https://atendalis.blackfindr.com.br/maquiadoras', label: 'Agenda para maquiadora' },
    { href: 'https://atendalis.blackfindr.com.br/depilacao', label: 'Agenda e fila para depilação' },
    { href: 'https://atendalis.blackfindr.com.br/barbearias', label: 'Agenda e fila para barbearia' },
  ],
  transcribr: [
    { href: 'https://aitranscribr.com/gravador-de-reuniao', label: 'Gravador de reunião com IA' },
    { href: 'https://aitranscribr.com/transcrever-reuniao', label: 'Como transcrever uma reunião' },
    { href: 'https://aitranscribr.com/gerador-de-ata', label: 'Gerador de ata grátis, em Word ou PDF' },
    { href: 'https://aitranscribr.com/ata-de-reuniao', label: 'Ata de reunião pronta' },
    { href: 'https://aitranscribr.com/ata-de-assembleia', label: 'Ata de assembleia de condomínio' },
    { href: 'https://aitranscribr.com/transcrever-audio-em-texto', label: 'Transcrever áudio em texto' },
    { href: 'https://aitranscribr.com/transcrever-aula', label: 'Transcrever aula' },
    { href: 'https://aitranscribr.com/transcrever-entrevista', label: 'Transcrever entrevista' },
    { href: 'https://aitranscribr.com/alternativa-ao-plaud', label: 'Alternativa ao Plaud' },
  ],
  checkolino: [
    { href: 'https://checkolino.vercel.app/calculadora-de-mesada/', label: 'Calculadora de mesada por idade' },
    { href: 'https://checkolino.vercel.app/quanto-dar-de-mesada/', label: 'Quanto dar de mesada por idade' },
    { href: 'https://checkolino.vercel.app/tarefas-domesticas-por-idade/', label: 'Tarefas domésticas por idade' },
    { href: 'https://checkolino.vercel.app/quadro-de-recompensas/', label: 'Quadro de recompensas para crianças' },
  ],
  'rotina-infantil': [
    { href: 'https://rotinainfantil.app.br/quadro-de-rotina-para-imprimir/', label: 'Quadro de rotina para imprimir' },
  ],
};
