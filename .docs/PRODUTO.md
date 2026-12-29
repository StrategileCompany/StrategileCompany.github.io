# PRODUTO — StrategileCompany

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Vitrine (celular 3D ou tela cheia) com os públicos → manifesto → prova → capacidades → processo → contato |
| `/portfolio` | Índice dos 17 produtos em grade de ícones, com a maturidade de cada um |
| `/portfolio/[slug]` | Landing por produto: ícone + tagline + iPhone com tela real, o que faz, capacidades, engenharia, stack, navegação prev/next |
| `/portfolio/strategile` | Página de vendas do Strategile (só PT), no lugar da landing genérica: a promessa, demonstração clicável do pedido de compra, três dores, dúvidas e WhatsApp como único próximo passo. Em inglês segue a landing genérica |
| `/en`, `/en/portfolio`, `/en/portfolio/[slug]` | O site inteiro em inglês, com URL própria e indexável |
| `/agentes`, `/en/agentes` | [x] no ar desde 2026-09-16 (`https://www.strategilecompany.com.br/agentes/`, `/en/agentes/`) — divisão de agentes: pitch aprovado (T-019), 3 cartas estáticas sem preço (T-018), CTA único para a vitrine |
| `/automacao-de-processos` | Página de busca (só PT) para quem procura automação de processos: calculadora de horas de tarefa manual que monta a mensagem do WhatsApp, por onde começar, quatro exemplos ligados aos produtos e dúvidas. Sem preço e sem economia prometida |
| `/sitemap.xml`, `/robots.txt` | Gerados por `app/sitemap.ts` e `app/robots.ts` |
| 404 | "Tela não encontrada." |

## Fluxos principais

1. **Descoberta no computador**: o celular 3D abre apps sozinho no topo e para quando o visitante
   chega perto. Clique num ícone abre o app no aparelho e o texto ao lado. Rolando a página, cada
   trecho fala com um público e o celular mostra o app dele.
2. **Descoberta no celular**: a primeira tela é a tela inicial. Toque abre o app em tela cheia com
   uma folha de texto; voltar fecha. Abaixo, um cartão por público.
3. **Contato**: WhatsApp é o botão principal (`wa.me/5522997552969`, com mensagem pré-preenchida
   no idioma da página) e o e-mail (`mailto:strategilesoftware@gmail.com`) é o segundo.
4. **Idioma**: o toggle PT/EN navega entre `/` e `/en` — a rota é a autoridade sobre o idioma.
   Fora de `/en`, a preferência salva em localStorage e o idioma do navegador decidem.

## Os 17 produtos

| # | Produto | Grupo | Para quem | Maturidade |
|---|---|---|---|---|
| 1 | Strategile | Comércio | diretores, compradores e gerentes de redes de lojas | produção |
| 2 | SmartScan | Comércio | donos de loja, gerentes, repositores e vendedores de balcão | produção |
| 3 | Layer 1 | Comércio | diretores e gestores de empresas que já têm ERP | produção |
| 4 | Xpid | Comércio | vendedores autônomos e comerciantes de bairro | produção |
| 5 | 2aFinder | Comércio | quem compra pela internet e quer decidir sem abrir vinte abas | produção |
| 6 | Atendalis | Serviços e gestão | dentistas, clínicas, salões, barbearias, estética e maquiagem | produção |
| 7 | TaMarkado | Serviços e gestão | equipes com vários profissionais e uma carteira de clientes para cuidar | desenvolvimento |
| 8 | Roteiro Temporada | Serviços e gestão | gestores de imóveis de temporada, proprietários e anfitriões | produção |
| 9 | AppIgreja | Serviços e gestão | pastores, tesoureiros, secretarias e membros | produção |
| 10 | passLand | Serviços e gestão | igrejas, produtores e organizadores de congressos e cursos | desenvolvimento |
| 11 | ConsultorIA | Serviços e gestão | donos de pequenas e médias empresas e seus consultores | produção |
| 12 | Prumo | Serviços e gestão | consultorias e equipes de processos e qualidade | produção |
| 13 | Transcribr | Serviços e gestão | quem faz reunião, entrevista ou atendimento e precisa do registro | produção |
| 14 | Checkolino | Família e uso pessoal | pais e mães que querem ensinar responsabilidade e dinheiro | produção |
| 15 | Rotina Infantil | Família e uso pessoal | famílias com crianças de 6 a 12 anos | produção |
| 16 | Limpa Dever | Família e uso pessoal | pais, professores e quem dá aula de reforço | produção |
| 17 | TantaGrana | Família e uso pessoal | quem quer controlar o próprio dinheiro, o da casa e o do negócio | desenvolvimento |

> **Layer 1 é o repositório `Rosetta`.** O nome público é sempre *Layer 1*; o repositório ainda
> não foi renomeado. Não usar "Rosetta", "layerOne", "CAMADA" nem "Dataluz" no site.

## Página de vendas do Strategile

- **Para quem:** dono de rede de lojas, no celular. Não é a página da Strategile Company.
- **Três dores:** loja que compra o que a outra tem parado, pedido feito de memória, preço de
  fornecedor sem comparação. São as três que o produto já resolve de ponta a ponta na compra.
- **Demonstração:** a conta é a da tela de Pedidos do produto, em versão curta
  (`lib/strategile-demo.ts`). **Lojas, produtos, marcas e preços são inventados** e a tela diz isso.
  Dado de cliente real nunca entra ali.
- **Sem número de resultado** até existir um medido e autorizado por um cliente.
- **Medição:** toque na demonstração = evento `demo_strategile`; WhatsApp = `contato_whatsapp`, com a
  seção de origem (`inicio`, `demonstracao`, `comecar`, `topo`).

## Divisão de agentes (subpágina)

Divisão comercial nova: a Strategile vende **agentes de IA que tocam setores inteiros**. A vitrine
é um produto separado, dinâmico, que já está no ar em
`https://agentes.strategilecompany.com.br/vitrine` (medido 200 com TLS válido em 2026-09-15).

> **Princípio: o site não duplica a vitrine.** A vitrine lê o banco com `revalidate 60`; o site é
> export estático. Repetir carta com número aqui congelaria medição e brigaria com a regra
> *"Só afirmar o que está de pé"*. O institucional apresenta a divisão e entrega o visitante.

| Item | Onde | Estado |
|---|---|---|
| Subpágina `/agentes` — pitch + 3 cartas estáticas + CTA para a vitrine | `app/agentes/page.tsx` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-011 |
| Mesma subpágina em inglês | `app/en/agentes/page.tsx` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-011 |
| Rota registrada em `allRoutes()` (sitemap + `hreflang`) | `lib/site.ts` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-011 |
| Chaves PT/EN da subpágina | `lib/i18n/dictionary.ts` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-011 |
| `openGraph` + `alternates` próprios da rota | `app/agentes/page.tsx` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-011 |
| Faixa na home entre `Capabilities` e `Process` | `components/home/` | [x] no ar em 2026-09-16 (`ee7d1b3`) — T-012 |
| Link de volta da vitrine para o estúdio | repo `Cluster` (`cluster-web`) | [ ] pendente — T-013 |
| Texto do pitch validado pelo dono | `.docs/MARKETING.md` | [x] aprovado pelo dono em 2026-09-16 — T-019 |

**Restrições que valem para esta subpágina:**

- **"Agentes" não entra na tela inicial.** É divisão de serviço, não produto do portfólio.
- **Dados estáticos, não `fetch`.** `output: export` resolve `fetch` no build; VPS fora do ar
  viraria deploy quebrado. Além disso as 3 cartas de hoje têm preço `null` e atributo sem valor.
- **Sem preço na subpágina** enquanto valer a regra de conteúdo abaixo (decisão do dono pendente,
  T-018).
- Se a rota mudar de endereço, o padrão é o stub de `public/` com `meta refresh` + `canonical` +
  `noindex` (T-010), porque `output: export` não suporta `redirects()`.

## Regras de conteúdo

- **Nunca** exibir avaliações de usuários nem preços
- Prova social só em números agregados e setores atendidos — nunca nome de cliente sem autorização
- Pouco foco nos sócios — o protagonista é o portfólio e a capacidade técnica
- Cada texto usa a língua de quem usa o app (`audience`), sem jargão técnico fora de `fact` e `stack`
- Texto curto por produto: tagline, essência (1–2 frases), 2 parágrafos, 3 capacidades, 1 fato de
  engenharia
- **Só afirmar o que está de pé.** A copy de cada produto sai do código e da documentação real
  dele; recurso construído mas não entregue não vira promessa na landing
- Ortografia PT-BR completa (todos os diacríticos) nas duas línguas do dicionário
