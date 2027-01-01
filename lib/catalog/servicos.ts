import type { Product } from './types';

/** Apps de quem presta serviço ou administra: agenda, temporada, igrejas, eventos, gestão. */
export const servicos: Product[] = [
  {
    slug: 'atendalis',
    name: 'Atendalis',
    category: { pt: 'Agenda e fila para atendimento', en: 'Booking & queue for service counters' },
    platform: 'web',
    status: 'production',
    accent: '#FFB693',
    iconGradient: ['#4A1A45', '#34102F'],
    copy: {
      pt: {
        tagline: 'A agenda anda enquanto você atende.',
        audience: 'dentistas, clínicas, salões, barbearias, estética e maquiagem',
        essence:
          'O cliente marca pelo link ou pelo QR Code do balcão, sem criar conta. Você aceita ou remarca falando, sem largar a tesoura nem tirar a luva.',
        description: [
          'O dia fica na tela do tablet ou da TV. Chegou um pedido de horário, você diz "Jarvis, aceitar" e continua o atendimento. Se o horário não serve, sugere outro na mesma hora, também por voz.',
          'Quem chega sem marcar entra na fila pelo celular e acompanha a vez. A TV da recepção mostra quem é o próximo. Se a internet cair, a agenda do dia continua na tela para consulta.',
        ],
        capabilities: [
          'Pedidos aceitos e remarcados por voz, com as mãos ocupadas',
          'Agendamento por link ou QR Code, sem o cliente baixar nada',
          'Fila de espera no celular e chamada na TV da recepção',
        ],
        fact: 'A agenda do dia fica guardada no próprio aparelho: sem internet, ela continua disponível para consulta e volta a receber pedidos quando a conexão retorna.',
        ask: 'Olá! Vim pelo site. Tenho um salão ou clínica e quero conhecer o Atendalis.',
      },
      en: {
        tagline: 'Your schedule moves while you work.',
        audience: 'dentists, clinics, salons, barbershops, aesthetics and make-up',
        essence:
          'Clients book through a link or the QR code on the counter, with no account. You accept or reschedule by speaking, without putting down the scissors.',
        description: [
          'The day stays on a tablet or TV. When a request arrives you say "Jarvis, accept" and carry on. If the time does not work, you suggest another one right away, also by voice.',
          'Walk-ins join the queue on their phones and follow their turn. The waiting-room TV shows who is next. If the internet drops, the day stays on screen for reference.',
        ],
        capabilities: [
          'Requests accepted and rescheduled by voice, hands busy',
          'Booking by link or QR code, nothing for the client to install',
          'Queue on the phone and calls on the waiting-room TV',
        ],
        fact: 'The day is stored on the device itself: without internet it stays available for reference and starts receiving requests again when the connection returns.',
        ask: 'Hi! I came from the site. I run a salon or clinic and would like to know more about Atendalis.',
      },
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'PWA', 'Vosk'],
    site: 'https://atendalis.blackfindr.com.br/',
  },
  {
    slug: 'tamarkado',
    name: 'TaMarkado',
    category: { pt: 'Agendamento e gestão de clientes', en: 'Scheduling & client management' },
    platform: 'web',
    status: 'development',
    accent: '#3B82F6',
    iconGradient: ['#3B82F6', '#8B5CF6'],
    copy: {
      pt: {
        tagline: 'Horário confirmado, cliente de volta.',
        audience: 'equipes com vários profissionais e uma carteira de clientes para cuidar',
        essence:
          'Agenda da equipe inteira, com confirmação em cada horário, e mensagens de WhatsApp para lembrar, parabenizar e trazer de volta quem sumiu.',
        description: [
          'Cada profissional com sua coluna, por dia, semana ou mês. De longe se vê o que está confirmado, o que falta confirmar e onde ainda cabe alguém. Os clientes entram direto dos contatos do Google, com o histórico do que já fizeram.',
          'Quem faz aniversário, quem não aparece há meses e quem ficou devendo já vêm separados em listas. Você escolhe o texto e envia pelo WhatsApp com o nome da pessoa.',
        ],
        capabilities: [
          'Agenda por profissional, com confirmação em cada horário',
          'WhatsApp para aniversariantes, clientes sumidos e pagamentos em aberto',
          'Clientes importados dos contatos do Google, com histórico',
        ],
        fact: 'Backend serverless multi-tenant: 20 controllers em Azure Functions, ~54 endpoints REST e pipeline próprio de 5 middlewares.',
        ask: 'Olá! Vim pelo site. Quero organizar a agenda da minha equipe com o TaMarkado.',
      },
      en: {
        tagline: 'Appointment confirmed, client back again.',
        audience: 'teams with several professionals and a client base to look after',
        essence:
          'A calendar for the whole team, with confirmation on every slot, and WhatsApp messages to remind, congratulate and bring back clients who drifted away.',
        description: [
          'Each professional has a column, by day, week or month. At a glance you see what is confirmed, what is pending and where someone still fits. Clients come straight from Google Contacts, with the history of their services.',
          'Birthdays, clients absent for months and open payments come already sorted into lists. You choose the text and send it by WhatsApp with the person\'s name.',
        ],
        capabilities: [
          'A calendar per professional, with confirmation on every slot',
          'WhatsApp for birthdays, absent clients and open payments',
          'Clients imported from Google Contacts, with history',
        ],
        fact: 'Serverless multi-tenant backend: 20 Azure Functions controllers, ~54 REST endpoints, a custom 5-middleware pipeline.',
        ask: "Hi! I came from the site. I would like to organise my team's schedule with TaMarkado.",
      },
    },
    stack: ['.NET 10', 'Azure Functions', 'Blazor WebAssembly', 'SQL Server', 'Google People API'],
  },
  {
    slug: 'roteiro-temporada',
    name: 'Roteiro Temporada',
    homeLabel: 'Roteiro',
    category: { pt: 'Gestão de locação de temporada', en: 'Vacation rental management' },
    platform: 'hybrid',
    status: 'production',
    accent: '#0A7AAE',
    iconGradient: ['#0A7AAE', '#122E63'],
    copy: {
      pt: {
        tagline: 'Quem deve para quem, sem discussão no fim do mês.',
        audience: 'gestores de imóveis de temporada, proprietários e anfitriões',
        essence:
          'As reservas do Airbnb e do Booking entram sozinhas e o valor de cada uma já sai dividido entre gestor, proprietário e limpeza.',
        description: [
          'Cada imóvel tem o seu acordo: comissão, taxa de limpeza, quem recebe do hóspede. Você cadastra a regra uma vez e toda reserva passa a ser calculada por ela. No fechamento, o acerto está pronto, reserva por reserva.',
          'O proprietário entra e vê só o que é dele. A equipe de limpeza vê as próximas saídas. Você confirma o pagamento com um toque, confere com o extrato do banco e envia ao hóspede um guia digital da casa.',
        ],
        capabilities: [
          'Reservas do Airbnb e do Booking no mesmo calendário',
          'Divisão automática entre gestor, proprietário e limpeza',
          'Acesso separado: cada pessoa vê o que é seu',
        ],
        fact: 'Motor financeiro próprio com regra de acerto bilateral e dez cenários de split por reserva.',
        ask: 'Olá! Vim pelo site. Administro imóveis de temporada e quero conhecer o Roteiro.',
      },
      en: {
        tagline: 'Who owes whom, with no argument at month end.',
        audience: 'vacation rental managers, owners and hosts',
        essence:
          'Airbnb and Booking reservations arrive on their own, and each amount is already split between manager, owner and cleaning.',
        description: [
          'Every property has its own agreement: commission, cleaning fee, who receives from the guest. You enter the rule once and every booking follows it. At closing time the settlement is ready, booking by booking.',
          'Owners sign in and see only what is theirs. Cleaners see the next check-outs. You confirm payments with one tap, match them with the bank statement and send guests a digital house guide.',
        ],
        capabilities: [
          'Airbnb and Booking reservations on one calendar',
          'Automatic split between manager, owner and cleaning',
          'Separate access: everyone sees what is theirs',
        ],
        fact: 'A custom financial engine with a bilateral settlement rule and ten split scenarios per booking.',
        ask: 'Hi! I came from the site. I manage vacation rentals and would like to know more about Roteiro.',
      },
    },
    stack: ['React', 'TypeScript', 'Supabase', 'Stripe', 'PWA', 'Open Finance'],
  },
  {
    slug: 'app-igreja',
    name: 'AppIgreja',
    category: { pt: 'Gestão para igrejas e convenções', en: 'Management for churches and conventions' },
    platform: 'hybrid',
    status: 'production',
    accent: '#4FC3F7',
    // Branco como na tela inicial do celular: é o fundo que dá contraste à bíblia azul
    iconGradient: ['#FFFFFF', '#E7EDF4'],
    iconImage: { src: '/icons/app-igreja.png', mode: 'glyph' },
    copy: {
      pt: {
        tagline: 'A igreja organizada, para cuidar melhor de pessoas.',
        audience: 'pastores, tesoureiros, secretarias e membros',
        essence:
          'Membros, tesouraria, agenda e conteúdo devocional em um só lugar, da congregação à convenção.',
        description: [
          'O tesoureiro registra entradas e saídas, fecha o período e apresenta o relatório à diretoria. A secretaria encontra o cadastro de cada membro, com cargos e participação. O pastor acompanha a agenda e as congregações.',
          'No celular, o membro contribui por PIX, apresenta a carteirinha digital, vê os próximos cultos e recebe a palavra do dia. Cada pessoa acessa somente o que cabe à sua função.',
        ],
        capabilities: [
          'Tesouraria com fechamento de período e relatório em PDF',
          'Cadastro de membros e carteirinha digital com verificação',
          'Dízimos e ofertas por PIX, agenda e devocional no celular',
        ],
        fact: 'App publicado na Play Store com 58 páginas web e 18 telas mobile — o payload PIX (EMV BR Code) e o CRC16 foram implementados do zero.',
        ask: 'Olá! Vim pelo site e gostaria de conhecer o AppIgreja para a nossa igreja.',
      },
      en: {
        tagline: 'A well-run church, with more time for people.',
        audience: 'pastors, treasurers, church offices and members',
        essence:
          'Members, treasury, calendar and devotional content in one place, from a single congregation to a convention.',
        description: [
          'The treasurer records income and expenses, closes the period and presents the report to the board. The office finds every member record, with roles and participation. The pastor follows the calendar and the congregations.',
          'On the phone, members give by PIX, show their digital card, see upcoming services and receive the daily reading. Each person has access only to what their role requires.',
        ],
        capabilities: [
          'Treasury with period closing and PDF reports',
          'Member records and a verifiable digital card',
          'Tithes and offerings by PIX, calendar and devotional on the phone',
        ],
        fact: 'Published on the Play Store with 58 web pages and 18 mobile screens — the PIX payload (EMV BR Code) and CRC16 were implemented from scratch.',
        ask: 'Hi! I came from the site and would like to know more about AppIgreja for our church.',
      },
    },
    stack: ['React', 'TypeScript', 'Material-UI', 'Node.js', 'PostgreSQL'],
    site: 'https://www.appigreja.com/',
  },
  {
    slug: 'passland',
    name: 'passLand',
    category: { pt: 'Inscrições e gestão de eventos', en: 'Event registration & management' },
    platform: 'web',
    status: 'development',
    accent: '#5A74FF',
    iconGradient: ['#4B69FF', '#2F49D6'],
    copy: {
      pt: {
        tagline: 'Da inscrição à portaria, com a marca do seu evento.',
        audience: 'igrejas, produtores e organizadores de congressos e cursos',
        essence:
          'Página do evento com a sua marca, lotes e cupons, credenciamento por QR Code e o resultado do evento em uma tela.',
        description: [
          'Você monta a página do congresso, do retiro ou do workshop com o seu nome e as suas cores. Define os lotes, os cupons e os dias. Cada participante recebe um ingresso com QR Code.',
          'Na entrada, a equipe lê o código e o nome aparece. Dá para controlar também a entrega do kit. No fim, o organizador vê quantos vieram e o que o evento deixou de resultado.',
        ],
        capabilities: [
          'Página do evento com sua marca, lotes e cupons',
          'Entrada e entrega de kit por QR Code',
          'Eventos de vários dias, com receita, custo e resultado',
        ],
        fact: 'Cada organizador tem a própria marca e as próprias cores na mesma plataforma, e o acesso pode vir direto do AppIgreja, com um único login.',
        ask: 'Olá! Vim pelo site. Organizo eventos e quero conhecer o passLand.',
      },
      en: {
        tagline: 'From sign-up to the door, under your event brand.',
        audience: 'churches, producers and organisers of conferences and courses',
        essence:
          'An event page with your brand, ticket batches and coupons, QR code accreditation and the event result on one screen.',
        description: [
          'You build the page for the conference, retreat or workshop with your name and colours. You set batches, coupons and days. Each participant gets a ticket with a QR code.',
          'At the entrance, staff scan the code and the name appears. Kit delivery can be tracked too. At the end, the organiser sees how many came and what the event left as a result.',
        ],
        capabilities: [
          'Event page with your brand, batches and coupons',
          'Entrance and kit delivery by QR code',
          'Multi-day events, with revenue, cost and result',
        ],
        fact: 'Each organiser keeps their own brand and colours on the same platform, and access can come straight from AppIgreja with a single login.',
        ask: 'Hi! I came from the site. I organise events and would like to know more about passLand.',
      },
    },
    stack: ['React', 'TypeScript', 'Material-UI', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'consultoria',
    name: 'ConsultorIA',
    category: { pt: 'Diagnóstico financeiro para empresas', en: 'Financial diagnosis for companies' },
    platform: 'web',
    status: 'production',
    accent: '#6AA6FF',
    iconGradient: ['#1A2130', '#06070A'],
    copy: {
      pt: {
        tagline: 'Sua empresa vende bem. Sobra dinheiro?',
        audience: 'donos de pequenas e médias empresas e seus consultores',
        essence:
          'Envie o DRE e o balanço, ou responda a um questionário, e receba um diagnóstico com o que corrigir primeiro.',
        description: [
          'O sistema lê os números da empresa e verifica 39 sinais: margem apertada, prazo de recebimento longo, estoque pesado, despesa que cresceu mais do que a venda. O Índice de Saúde resume a situação e mostra de onde veio cada ponto.',
          'Você descobre quanto precisa vender para empatar, em quantos dias o dinheiro volta para o caixa e o que muda se o preço ou o prazo mudar. No fim, um plano de 30, 60 e 90 dias organiza as ações por prioridade.',
        ],
        capabilities: [
          'Diagnóstico a partir do DRE, do balanço ou de um questionário guiado',
          'Ponto de equilíbrio, ciclo do dinheiro e simulação de cenários',
          'Plano de ação de 30, 60 e 90 dias',
        ],
        fact: 'Os 39 sinais são calculados por regras financeiras fixas, e cada conclusão aponta o número do DRE ou do balanço que a gerou.',
        ask: 'Olá! Vim pelo site. Quero um diagnóstico financeiro da minha empresa com o ConsultorIA.',
      },
      en: {
        tagline: 'Your company sells well. Is there money left?',
        audience: 'owners of small and medium companies and their advisers',
        essence:
          'Upload the income statement and balance sheet, or answer a questionnaire, and get a diagnosis of what to fix first.',
        description: [
          'The system reads the company figures and checks 39 signals: thin margin, long collection period, heavy stock, expenses growing faster than sales. The Health Index sums up the situation and shows where each point came from.',
          'You find out how much you must sell to break even, how many days money takes to return to the till and what changes if price or terms change. At the end, a 30, 60 and 90-day plan sorts actions by priority.',
        ],
        capabilities: [
          'Diagnosis from statements or a guided questionnaire',
          'Break-even, cash cycle and scenario simulation',
          'A 30, 60 and 90-day action plan',
        ],
        fact: 'The 39 signals follow fixed financial rules, and every conclusion points to the figure in the statements that produced it.',
        ask: 'Hi! I came from the site. I would like a financial diagnosis of my company with ConsultorIA.',
      },
    },
    stack: ['React', 'Node.js', 'Express', 'Material-UI'],
  },
  {
    slug: 'prumo',
    name: 'Prumo',
    category: { pt: 'Mapeamento de processos', en: 'Process mapping' },
    platform: 'web',
    status: 'production',
    accent: '#D09A4A',
    iconGradient: ['#1B2126', '#1B2126'],
    copy: {
      pt: {
        tagline: 'Da entrevista ao mapa do processo.',
        audience: 'consultorias e equipes de processos e qualidade',
        essence:
          'Transforma documentos e transcrições de entrevistas em mapas de processo editáveis, organizados por empresa e setor.',
        description: [
          'A consultora entrevista, envia a transcrição e recebe o mapa com raias, etapas e decisões. Ajusta o que for preciso no próprio canvas ou leva o arquivo para o draw.io. A parte demorada, desenhar do zero, deixa de existir.',
          'Cada empresa atendida tem sua árvore: setor, documento, processo. O que foi levantado em campo fica junto do mapa que saiu dali, e a entrega vai com a marca da consultoria.',
        ],
        capabilities: [
          'Mapa com raias a partir de documento ou transcrição',
          'Edição no canvas e exportação para o draw.io',
          'Organização por empresa, setor e processo, com a sua marca',
        ],
        fact: 'O mapa nasce como estrutura de dados, não como imagem: por isso cada etapa, raia e decisão continua editável depois de gerada.',
        ask: 'Olá! Vim pelo site. Trabalho com processos e quero conhecer o Prumo.',
      },
      en: {
        tagline: 'From the interview to the process map.',
        audience: 'consultancies and process and quality teams',
        essence:
          'Turns documents and interview transcripts into editable process maps, organised by company and department.',
        description: [
          'The consultant runs the interview, uploads the transcript and receives a map with lanes, steps and decisions. They adjust it on the canvas or take the file to draw.io. The slow part, drawing from scratch, is gone.',
          'Each client company has its own tree: department, document, process. Field notes stay next to the map they produced, and the delivery carries the consultancy brand.',
        ],
        capabilities: [
          'Swimlane map from a document or transcript',
          'Canvas editing and draw.io export',
          'Organised by company, department and process, under your brand',
        ],
        fact: 'The map is created as structured data, not as an image, so every step, lane and decision stays editable afterwards.',
        ask: 'Hi! I came from the site. I work with processes and would like to know more about Prumo.',
      },
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'React Flow'],
  },
  {
    slug: 'transcribr',
    name: 'Transcribr',
    category: { pt: 'Gravação e transcrição com IA', en: 'AI recording & transcription' },
    platform: 'hybrid',
    status: 'production',
    accent: '#E2A03F',
    iconGradient: ['#F6F3ED', '#DED7C8'],
    copy: {
      pt: {
        tagline: 'A reunião acabou e a ata está pronta.',
        audience: 'quem faz reunião, entrevista ou atendimento e precisa do registro',
        essence:
          'Grave pelo app no celular ou pelo navegador e receba a transcrição, o resumo, as decisões e as tarefas com responsável.',
        description: [
          'Use o app no Android ou no iPhone, ou grave pelo navegador do computador, sem comprar aparelho nenhum. Toque em gravar e preste atenção na conversa. Se algo importante for dito, um toque marca o momento.',
          'Quando você encerra, os documentos já estão montados: o que foi dito, o que foi decidido e quem ficou de fazer o quê. Serve para reunião, chamada, entrevista ou aula.',
        ],
        capabilities: [
          'App para Android e iPhone, e gravação pelo navegador',
          'Transcrição, resumo, decisões e tarefas ao encerrar',
          '3 horas de transcrição grátis para começar, sem cartão',
        ],
        fact: 'A cada quinze segundos o trecho gravado já sobe para o servidor — se a conexão cair, a bateria acabar ou a aba fechar, o que já foi dito continua salvo.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o Transcribr.',
      },
      en: {
        tagline: 'The meeting is over and the minutes are ready.',
        audience: 'people who run meetings, interviews or appointments and need a record',
        essence:
          'Record with the phone app or in the browser and get the transcript, summary, decisions and tasks with an owner.',
        description: [
          'Use the app on Android or iPhone, or record in your computer browser, with no device to buy. Tap record and pay attention to the conversation. If something important is said, one tap marks the moment.',
          'When you stop, the documents are ready: what was said, what was decided and who will do what. It works for meetings, calls, interviews or classes.',
        ],
        capabilities: [
          'Android and iPhone apps, plus recording in the browser',
          'Transcript, summary, decisions and tasks when you stop',
          '3 free hours of transcription to start, no card needed',
        ],
        fact: 'Every fifteen seconds the recorded chunk is already on the server — if the connection drops, the battery dies or the tab closes, what was said stays saved.',
        ask: 'Hi! I came from the site and would like to know more about Transcribr.',
      },
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'MinIO', 'PWA'],
    site: 'https://aitranscribr.com/',
  },
];
