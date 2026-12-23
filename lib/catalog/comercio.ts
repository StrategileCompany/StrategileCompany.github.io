import type { Product } from './types';

/** Apps de quem vende: redes, lojas, estoque e vendedor autônomo. */
export const comercio: Product[] = [
  {
    slug: 'strategile',
    name: 'Strategile',
    category: { pt: 'Inteligência de varejo multi-loja', en: 'Multi-store retail intelligence' },
    platform: 'hybrid',
    status: 'production',
    accent: '#22D3EE',
    iconGradient: ['#1E293B', '#0F172A'],
    iconImage: { src: '/icons/strategile.png', mode: 'bleed' },
    copy: {
      pt: {
        tagline: 'O que comprar, o que transferir e quem está batendo meta.',
        audience: 'diretores, compradores e gerentes de redes de lojas',
        essence:
          'Lê todo dia as vendas e o estoque do ERP que a rede já usa e devolve a sugestão de compra, a transferência entre filiais e a meta de cada vendedor.',
        description: [
          'O comprador abre a sugestão de pedido calculada pelo giro e pelo prazo real de cada fornecedor. Antes de comprar, vê se o item está parado em outra filial e pode ser transferido. O que não gira aparece separado, com o valor que está preso ali.',
          'O gerente de vendas acompanha metas e ranking pelo celular. O diretor pergunta por texto ou por voz, em português comum, e recebe a resposta calculada direto nos dados da empresa. Pensado para pet shops, materiais de construção, autopeças e distribuidores.',
        ],
        capabilities: [
          'Sugestão de compra por giro e prazo de entrega, com transferência entre lojas',
          'Metas e ranking de vendedores no celular da equipe',
          'Perguntas por texto ou voz sobre venda, estoque e margem',
        ],
        fact: 'Quatro stacks coordenadas — web Blazor com mais de 30 telas, app Flutter, servidor TypeScript e agente Go via WebSocket somente de saída, com sandbox SELECT-only em duas camadas.',
        ask: 'Olá! Vim pelo site. Tenho uma rede de lojas e quero conhecer o Strategile.',
      },
      en: {
        tagline: 'What to buy, what to transfer and who is hitting target.',
        audience: 'directors, buyers and managers of retail chains',
        essence:
          'Reads sales and stock every day from the ERP the chain already uses and returns purchase suggestions, transfers between branches and the target of each salesperson.',
        description: [
          'The buyer opens an order suggestion calculated from turnover and the real lead time of each supplier. Before buying, they see whether the item is idle in another branch and can be transferred. Slow movers are listed apart, with the money tied up in them.',
          'The sales manager follows targets and ranking on the phone. The director asks a question by text or voice, in everyday language, and gets an answer calculated straight from company data. Designed for pet shops, building supplies, auto parts and distributors.',
        ],
        capabilities: [
          'Purchase suggestions by turnover and lead time, with transfers between stores',
          "Targets and sales ranking on the team's phones",
          'Text or voice questions about sales, stock and margin',
        ],
        fact: 'Four coordinated stacks — a 30+ screen Blazor web app, a Flutter app, a TypeScript server and a Go agent over outbound-only WebSocket, with a two-layer SELECT-only sandbox.',
        ask: 'Hi! I came from the site. I run a retail chain and would like to know more about Strategile.',
      },
    },
    stack: ['Blazor WebAssembly', '.NET 8', 'Azure Functions', 'SQL Server', 'Flutter'],
  },
  {
    slug: 'smart-scan',
    name: 'SmartScan',
    category: { pt: 'Coleta e conferência de estoque', en: 'Stock counting & receiving' },
    platform: 'hybrid',
    status: 'production',
    accent: '#2DD4BF',
    iconGradient: ['#14938A', '#0A4F4A'],
    copy: {
      pt: {
        tagline: 'Bipe, confira a nota e siga para a próxima.',
        audience: 'donos de loja, gerentes, repositores e vendedores de balcão',
        essence:
          'O celular da equipe vira coletor: bipa a mercadoria, confere a nota, monta orçamento e imprime etiqueta, tudo ligado ao sistema da loja.',
        description: [
          'Na chegada da mercadoria, cada um bipa com o próprio celular e a conferência soma em tempo real. O som avisa quando o item está certo e quando não está na nota. Se quiser contar sem influência, a conferência cega esconde a quantidade esperada.',
          'No corredor, o vendedor bipa os produtos e o orçamento já sai montado. A etiqueta imprime na Zebra da loja. Se a internet falhar, a leitura continua e sincroniza depois.',
        ],
        capabilities: [
          'Conferência de nota em equipe, cega ou assistida, com som de certo e errado',
          'Orçamento montado no corredor, bipando o produto',
          'Etiqueta na impressora da loja e preço direto do seu ERP',
        ],
        fact: 'O serviço Windows roda com atualização e rollback automáticos, fala SOAP com a SEFAZ usando certificado digital e sincroniza sessões de leitura entre aparelhos via Socket.IO.',
        ask: 'Olá! Vim pelo site. Quero usar o SmartScan para conferir nota e estoque na minha loja.',
      },
      en: {
        tagline: 'Scan, check the invoice, move to the next one.',
        audience: 'store owners, managers, stock clerks and counter staff',
        essence:
          "The team's phones become scanners: they check goods against the invoice, build quotes and print labels, all connected to the store system.",
        description: [
          'When goods arrive, everyone scans with their own phone and the count adds up in real time. A sound tells whether the item is right or missing from the invoice. For an unbiased count, blind mode hides the expected quantity.',
          'On the shop floor, the salesperson scans products and the quote is ready. Labels print on the store Zebra printer. If the connection fails, scanning continues and syncs later.',
        ],
        capabilities: [
          'Team receiving, blind or assisted, with right and wrong sounds',
          'Quotes built on the shop floor by scanning products',
          'Labels on the store printer and prices straight from your ERP',
        ],
        fact: 'The Windows service runs with automatic update and rollback, speaks SOAP to the tax authority using a digital certificate and syncs scanning sessions across devices via Socket.IO.',
        ask: 'Hi! I came from the site. I would like to use SmartScan for receiving and stock counts in my store.',
      },
    },
    stack: ['Flutter', 'React PWA', 'Node.js', 'SQL Server', 'Socket.IO', 'Zebra ZPL'],
  },
  {
    slug: 'layer-one',
    name: 'Layer 1',
    category: { pt: 'Gestão sob medida sobre o ERP existente', en: 'Custom management on the existing ERP' },
    platform: 'web',
    status: 'production',
    accent: '#6BDFEB',
    iconGradient: ['#0A1A24', '#040C12'],
    copy: {
      pt: {
        tagline: 'Os números do seu ERP, do jeito que a diretoria pergunta.',
        audience: 'diretores e gestores de empresas que já têm ERP',
        essence:
          'Telas de gestão feitas para a sua empresa, lidas direto do ERP que ela já usa. Sem trocar de sistema e sem redigitar nada.',
        description: [
          'O ERP guarda tudo, mas responde pouco. O Layer 1 aprende o significado de cada tabela comparando com os relatórios que a sua equipe já confere. A tela só é liberada quando o número bate com o que você reconhece como certo.',
          'A partir daí, venda, financeiro e estoque ganham telas próprias, com os nomes e os cortes que a sua diretoria usa. O acesso ao banco é somente de leitura: nada é alterado no ERP e cada consulta fica registrada.',
        ],
        capabilities: [
          'Telas de venda, financeiro e estoque montadas para cada empresa',
          'Leitura do ERP sem alterar nada nele, com registro de cada consulta',
          'Conexão que parte da sua rede, sem abrir portas para fora',
        ],
        fact: 'Faturamento e CMV reconciliados exato contra o DRE do próprio ERP do cliente em três meses seguidos — 537 testes automatizados guardam o motor.',
        ask: 'Olá! Vim pelo site. Já tenho ERP e quero telas de gestão sob medida com o Layer 1.',
      },
      en: {
        tagline: 'Your ERP numbers, the way management asks for them.',
        audience: 'directors and managers of companies that already run an ERP',
        essence:
          'Management screens made for your company, read straight from the ERP it already uses. No system replacement and no retyping.',
        description: [
          'The ERP stores everything but answers little. Layer 1 learns what each table means by comparing it with reports your team already checks. A screen is only released when the number matches what you recognise as right.',
          'From there, sales, finance and stock get their own screens, with the names and breakdowns your management uses. Database access is read-only: nothing changes in the ERP and every query is logged.',
        ],
        capabilities: [
          'Sales, finance and stock screens assembled for each company',
          'Reads the ERP without changing it, with every query logged',
          'A connection that starts inside your network, with no open ports',
        ],
        fact: "Revenue and COGS reconciled exactly against the client's own ERP income statement for three consecutive months — 537 automated tests guard the engine.",
        ask: 'Hi! I came from the site. We already run an ERP and want custom management screens with Layer 1.',
      },
    },
    stack: ['Next.js', 'TypeScript', 'Drizzle', 'PostgreSQL', 'Playwright'],
  },
  {
    slug: 'xpid',
    name: 'Xpid',
    category: { pt: 'Vendas para quem trabalha por conta própria', en: 'Sales for independent sellers' },
    platform: 'mobile',
    status: 'production',
    accent: '#2563EB',
    iconGradient: ['#3B82F6', '#1D4ED8'],
    copy: {
      pt: {
        tagline: 'Venda anotada, fiado em dia, lucro na mão.',
        audience: 'vendedores autônomos e comerciantes de bairro',
        essence:
          'Anote a venda no celular, controle quem está devendo e saiba quanto sobrou. Funciona mesmo sem internet.',
        description: [
          'Vendeu, anotou: o estoque baixa sozinho e, se for fiado, a parcela já fica marcada no nome do cliente. Compra em caixa e vende por unidade? O Xpid faz a conta de ovo, bandeja, cartela ou caixa.',
          'O lucro que aparece é o de verdade, descontado o que você pagou na mercadoria. A nota sai na impressora Bluetooth, na hora, na frente do cliente. Sem sinal, a venda continua e o celular guarda tudo até a internet voltar.',
        ],
        capabilities: [
          'Venda, estoque e recebimento mesmo sem internet',
          'Fiado com parcela, data e quanto cada cliente ainda deve',
          'Comprovante impresso na hora pela impressora Bluetooth',
        ],
        fact: 'Estoque event-sourced com custeio FIFO por lotes e fila de sincronização com UUID idempotente — 27 telas mobile mais painel web.',
        ask: 'Olá! Vim pelo site. Vendo por conta própria e quero conhecer o Xpid.',
      },
      en: {
        tagline: 'Sale noted, credit tracked, profit clear.',
        audience: 'independent sellers and neighbourhood shopkeepers',
        essence:
          'Note the sale on your phone, track who owes you and know how much was left. It works even without internet.',
        description: [
          'Sold it, noted it: stock goes down on its own and, if it was on credit, the instalment is already under the customer name. Buy by the box and sell by the unit? Xpid does the maths for eggs, trays, cartons or boxes.',
          'The profit you see is the real one, after what you paid for the goods. The receipt prints on the Bluetooth printer in front of the customer. With no signal, sales go on and the phone keeps everything until the internet is back.',
        ],
        capabilities: [
          'Sales, stock and payments even without internet',
          'Store credit with instalments, dates and what each customer still owes',
          'Receipt printed on the spot by the Bluetooth printer',
        ],
        fact: 'Event-sourced inventory with batch FIFO costing and an idempotent sync queue — 27 mobile screens plus a web panel.',
        ask: 'Hi! I came from the site. I sell on my own and would like to know more about Xpid.',
      },
    },
    stack: ['React Native', 'SQLite', 'Node.js', 'Neon Postgres', 'ESC/POS Bluetooth'],
  },
  {
    slug: '2afinder',
    name: '2aFinder',
    category: { pt: 'Comparador de preços para compras online', en: 'Price comparison for online shopping' },
    platform: 'web',
    status: 'production',
    accent: '#F3821D',
    iconGradient: ['#F3821D', '#AE4200'],
    copy: {
      pt: {
        tagline: 'O produto certo, o preço de agora e a loja em que dá para confiar.',
        audience: 'quem compra pela internet e quer decidir sem abrir vinte abas',
        essence:
          'Compara o mesmo produto em várias lojas, mostra a hora em que o preço foi visto e diz o quanto confiar em quem vende.',
        description: [
          'Você procura por "notebook com 16 GB" e recebe só o que tem 16 GB. O catálogo parte do fabricante, então o 2aFinder sabe quais versões existem e não mistura modelo parecido com o que você pediu.',
          'Cada oferta traz o horário da coleta, o histórico de noventa dias e uma nota de confiança separada para a plataforma, o vendedor e o produto. As páginas também são legíveis por assistentes de IA, para quem já pede ajuda a eles na hora de comprar.',
        ],
        capabilities: [
          'Filtro que respeita o que você pediu, sem misturar modelos parecidos',
          'Preço com horário e histórico de noventa dias',
          'Confiança avaliada em três pontos: plataforma, vendedor e produto',
        ],
        fact: 'Cada rota publica dados estruturados schema.org para o agente ler sem raspar HTML, e a busca dispara descoberta, preço e confiança em paralelo, com orçamento de tempo por perna.',
        ask: 'Olá! Vim pelo site e quero saber mais sobre o 2aFinder.',
      },
      en: {
        tagline: 'The right product, the current price and a store you can trust.',
        audience: 'online shoppers who want to decide without opening twenty tabs',
        essence:
          'Compares the same product across stores, shows when the price was seen and tells you how far to trust the seller.',
        description: [
          'You search for a "16 GB laptop" and get only what has 16 GB. The catalogue starts from the manufacturer, so 2aFinder knows which versions exist and does not mix in similar models.',
          'Each offer carries the time it was collected, ninety days of history and a separate trust score for the platform, the seller and the product. Pages are also readable by AI assistants, for people who already ask them for shopping help.',
        ],
        capabilities: [
          'Filters that respect what you asked for, with no lookalike models',
          'Timestamped prices with ninety days of history',
          'Trust rated on three points: platform, seller and product',
        ],
        fact: 'Every route publishes schema.org structured data so an agent can read it without scraping HTML, and each search fans out discovery, pricing and trust in parallel under a per-leg time budget.',
        ask: 'Hi! I came from the site and would like to know more about 2aFinder.',
      },
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Turborepo', 'Node.js'],
    site: 'https://2afinder.com/',
  },
];
