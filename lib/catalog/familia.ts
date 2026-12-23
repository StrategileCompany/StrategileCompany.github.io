import type { Product } from './types';

/** Apps de casa: crianças, escola e dinheiro da família. */
export const familia: Product[] = [
  {
    slug: 'checkolino',
    name: 'Checkolino',
    category: { pt: 'Tarefas de casa e mesada', en: 'Chores & allowance' },
    platform: 'mobile',
    status: 'production',
    accent: '#12B472',
    iconGradient: ['#12B472', '#0A7A4C'],
    copy: {
      pt: {
        tagline: 'Tarefa feita, combinado cumprido.',
        audience: 'pais e mães que querem ensinar responsabilidade e dinheiro',
        essence:
          'As tarefas de casa viram a primeira renda da criança. Você define a rotina e o valor, ela marca o que fez, você confirma e o saldo cresce.',
        description: [
          'A criança abre o app e já sabe o que tem para hoje, com horário e valor. O lembrete é do aplicativo, então você não precisa repetir. Quando ela termina, você confirma com um toque, e nada entra no saldo sem o seu aval.',
          'No extrato, ela vê de onde veio cada valor. Na vitrine de prêmios, vê o que já pode levar e quanto falta para o resto. É assim que aprende a esperar, escolher e guardar.',
        ],
        capabilities: [
          'Rotina por dia da semana, com horário, valor e cronômetro',
          'Confirmação pelo celular do pai ou da mãe',
          'Extrato e vitrine de prêmios, em estrela, moeda ou real',
        ],
        fact: 'O saldo nunca é um número editável: é sempre a soma do extrato, e o aparelho da criança fica travado na visão dela até o PIN do responsável.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o Checkolino.',
      },
      en: {
        tagline: 'Chore done, deal kept.',
        audience: 'parents who want to teach responsibility and money',
        essence:
          "Chores become a child's first income. You set the routine and the value, they check off what they did, you confirm and the balance grows.",
        description: [
          'The child opens the app and knows what today holds, with time and value. The app does the reminding, so you do not have to repeat yourself. When they finish, you confirm with one tap, and nothing reaches the balance without your approval.',
          'The ledger shows where each amount came from. The reward shop shows what they can already take and how much is left for the rest. That is how they learn to wait, choose and save.',
        ],
        capabilities: [
          'A routine for each weekday, with time, value and timer',
          "Confirmation from either parent's phone",
          'Ledger and reward shop, in stars, coins or real money',
        ],
        fact: "The balance is never an editable number: it is always the sum of the ledger, and the child's device stays locked to their view until the parent's PIN.",
        ask: 'Hi! I came from the site and would like to know more about Checkolino.',
      },
    },
    stack: ['Flutter', 'Dart', 'iOS', 'Android'],
    site: 'https://checkolino.vercel.app/',
  },
  {
    slug: 'rotina-infantil',
    name: 'Rotina Infantil',
    homeLabel: 'Rotina',
    category: { pt: 'Rotina visual para crianças', en: 'Visual routine for kids' },
    platform: 'mobile',
    status: 'production',
    accent: '#F06292',
    iconGradient: ['#BDEBD8', '#A6DFC8'],
    copy: {
      pt: {
        tagline: 'A criança enxerga o tempo e segue o dia sozinha.',
        audience: 'famílias com crianças de 6 a 12 anos',
        essence:
          'O dia aparece em blocos do tamanho real de cada atividade. A criança inicia, conclui e ganha estrelas que viram prêmios.',
        description: [
          'Para uma criança, "daqui a pouco" não quer dizer nada. No quadro, dormir ocupa quase metade do dia e a TV é um bloco pequeno: ela vê quanto falta e o que vem depois, sem você precisar avisar.',
          'Escolha uma prioridade, como disciplina, estudos, movimento, alimentação ou equilíbrio emocional, e o dia já vem montado para a idade. As estrelas viram prêmios e são divididas em quatro potes, para aprender a gastar, guardar e partilhar.',
        ],
        capabilities: [
          '15 rotinas prontas por prioridade e idade, todas editáveis',
          'Estrelas, prêmios e quatro potes: gastar, reserva, sementinha e dízimo',
          'Mais de um filho, resumo da semana e área dos pais protegida',
        ],
        fact: 'As rotinas prontas já respeitam as medidas da Sociedade Brasileira de Pediatria e do Ministério da Saúde: a TV nunca passa de 1h15 e o bloco de sono fica entre 10h05 e 11h40.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o Rotina Infantil.',
      },
      en: {
        tagline: 'Kids see time and follow the day on their own.',
        audience: 'families with children aged 6 to 12',
        essence:
          'The day appears in blocks sized to each activity. The child starts, finishes and earns stars that turn into rewards.',
        description: [
          'To a child, "in a little while" means nothing. On the board, sleep fills almost half of the day and TV is a small block: they see how much is left and what comes next, without you having to say it.',
          'Pick a priority, such as discipline, study, movement, healthy eating or emotional balance, and the day comes ready for their age. Stars become rewards and are split into four jars, to learn how to spend, save and share.',
        ],
        capabilities: [
          '15 ready-made routines by priority and age, all editable',
          'Stars, rewards and four jars: spend, save, grow and give',
          'Several children, a weekly summary and a protected parents area',
        ],
        fact: 'The ready-made routines follow Brazilian pediatric and health-ministry guidelines: TV never goes past 1h15 and the sleep block stays between 10h05 and 11h40.',
        ask: 'Hi! I came from the site and would like to know more about Rotina Infantil.',
      },
    },
    stack: ['React Native', 'Expo', 'iOS', 'Android'],
    site: 'https://rotinainfantil.app.br/',
  },
  {
    slug: 'limpa-dever',
    name: 'Limpa Dever',
    category: { pt: 'Folhas de atividade para refazer', en: 'Worksheets to do again' },
    platform: 'web',
    status: 'production',
    accent: '#2BB5A8',
    iconGradient: ['#0F766E', '#0B5F59'],
    copy: {
      pt: {
        tagline: 'A folha já respondida, em branco outra vez.',
        audience: 'pais, professores e quem dá aula de reforço',
        essence:
          'Fotografe a atividade já feita e receba a mesma folha limpa, em A4, pronta para imprimir, com o gabarito no fim.',
        description: [
          'A prova é amanhã e a única folha para estudar já está preenchida. Tire uma foto: o Limpa Dever lê a atividade, refaz a folha sem as respostas e deixa tudo no tamanho certo para a impressora.',
          'O fundo sai branco de verdade, sem sombra de foto nem marca de borracha. O gabarito vem em uma página separada, para corrigir depois.',
        ],
        capabilities: [
          'Foto do celular transformada em folha A4 limpa',
          'Gabarito em página separada, para a correção',
          'Pronto para imprimir, sem ajuste de margem ou escala',
        ],
        fact: 'A folha entregue não é a foto retocada: o conteúdo é lido e a página é redesenhada, por isso o texto sai nítido e o fundo, branco.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o Limpa Dever.',
      },
      en: {
        tagline: 'A completed worksheet, blank again.',
        audience: 'parents, teachers and tutors',
        essence:
          'Photograph a finished worksheet and get the same sheet clean, in A4, ready to print, with the answer key at the end.',
        description: [
          'The test is tomorrow and the only practice sheet is already filled in. Take a photo: Limpa Dever reads the worksheet, rebuilds it without the answers and sizes it for the printer.',
          'The background comes out truly white, with no photo shadow or eraser marks. The answer key is on a separate page, for marking later.',
        ],
        capabilities: [
          'A phone photo turned into a clean A4 sheet',
          'Answer key on a separate page',
          'Ready to print, with no margin or scale adjustments',
        ],
        fact: 'The sheet is not a retouched photo: the content is read and the page is redrawn, which is why the text is sharp and the background white.',
        ask: 'Hi! I came from the site and would like to know more about Limpa Dever.',
      },
    },
    stack: ['React', 'TypeScript', 'Vite', 'PWA'],
  },
  {
    slug: 'bip-tv',
    name: 'Bip TV',
    category: { pt: 'TV escolhida pelos pais', en: 'TV chosen by parents' },
    platform: 'web',
    status: 'development',
    accent: '#FF8A3D',
    iconGradient: ['#FFF3DC', '#FFE3B8'],
    copy: {
      pt: {
        tagline: 'A criança escolhe o cartão. Você escolheu os desenhos.',
        audience: 'pais de crianças pequenas que querem controlar a tela',
        essence:
          'A criança passa um cartão com QR Code no leitor e a TV toca só aquele desenho. Quando termina, termina.',
        description: [
          'Você escolhe os vídeos e imprime os cartões. A criança pega um, passa no leitor e o desenho começa na TV. Sem controle remoto, sem busca e sem o próximo vídeo entrando sozinho.',
          'O tempo de tela do dia é definido por você. Quando ele acaba, a TV avisa com calma e para. A escolha continua sendo da criança, dentro do que a família combinou.',
        ],
        capabilities: [
          'Um cartão por desenho, com QR Code para a criança passar no leitor',
          'Sem recomendação automática e sem próximo vídeo',
          'Limite diário de tempo definido pelos pais',
        ],
        fact: 'Não existe algoritmo de recomendação no aplicativo: a TV toca apenas os vídeos dos cartões que a família cadastrou.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o Bip TV.',
      },
      en: {
        tagline: 'Your child picks the card. You picked the cartoons.',
        audience: 'parents of young children who want control over the screen',
        essence:
          'The child scans a card with a QR code and the TV plays only that cartoon. When it ends, it ends.',
        description: [
          'You choose the videos and print the cards. The child takes one, scans it and the cartoon starts on the TV. No remote, no search and no next video starting on its own.',
          'You set the screen time for the day. When it is over, the TV says so calmly and stops. The choice is still the child\'s, within what the family agreed.',
        ],
        capabilities: [
          'One card per cartoon, with a QR code for the child to scan',
          'No automatic recommendations and no next video',
          'A daily time limit set by the parents',
        ],
        fact: 'There is no recommendation algorithm in the app: the TV plays only the videos on the cards the family registered.',
        ask: 'Hi! I came from the site and would like to know more about Bip TV.',
      },
    },
    stack: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'SQLite'],
  },
  {
    slug: 'tantagrana',
    name: 'TantaGrana',
    category: { pt: 'Finanças pessoais por conversa', en: 'Personal finance by conversation' },
    platform: 'hybrid',
    status: 'development',
    accent: '#9FE870',
    iconGradient: ['#1E4400', '#0D2200'],
    copy: {
      pt: {
        tagline: 'Fale o gasto. Ele já entra na conta certa.',
        audience: 'quem quer controlar o próprio dinheiro, o da casa e o do negócio',
        essence:
          'Diga ou escreva "paguei 45,90 de mercado ontem no Nubank" e o lançamento aparece na conta e na categoria certas.',
        description: [
          'Você registra na hora, do jeito que falaria com alguém. Se faltar uma informação, o assistente pergunta. Importe o extrato do banco e as transferências entre as suas contas são reconhecidas sozinhas.',
          'O dinheiro pessoal, o da família e o da empresa ficam em espaços separados, no mesmo login. E os saldos fecham, porque cada valor que sai de um lugar entra em outro.',
        ],
        capabilities: [
          'Gasto registrado por voz ou por texto, em uma frase',
          'Pessoal, família e empresa separados no mesmo login',
          'Extrato importado, com transferências reconhecidas',
        ],
        fact: 'Motor contábil próprio: toda transação gera exatamente dois lançamentos atômicos, e o assistente opera com tool calling real — registrar receita, despesa e transferência — incluindo voz com speech-to-text.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o TantaGrana.',
      },
      en: {
        tagline: 'Say the expense. It lands in the right account.',
        audience: 'people managing their own, their household and their business money',
        essence:
          'Say or type "paid 45.90 for groceries yesterday on Nubank" and the entry appears in the right account and category.',
        description: [
          'You record it on the spot, the way you would tell someone. If something is missing, the assistant asks. Import your bank statement and transfers between your own accounts are recognised.',
          'Personal, family and business money live in separate spaces under one login. And balances add up, because every amount that leaves one place enters another.',
        ],
        capabilities: [
          'Expenses recorded by voice or text, in one sentence',
          'Personal, family and business separated under one login',
          'Statement import with transfers recognised',
        ],
        fact: 'A custom accounting engine: every transaction creates exactly two atomic postings, and the assistant runs on real tool calling — income, expense and transfer — including voice with speech-to-text.',
        ask: 'Hi! I came from the site and would like to know more about TantaGrana.',
      },
    },
    stack: ['.NET 10', 'Blazor WebAssembly', 'Azure Functions', 'SQL Server', 'Agent Framework'],
  },
];
