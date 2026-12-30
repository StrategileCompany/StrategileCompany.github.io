# TECNICO — StrategileCompany

## Stack

- **Next.js 14** (App Router, `output: export` — site 100% estático)
- **Tailwind CSS 3.4** + tokens próprios (ink/bone/gold, escala editorial, easings nomeados)
- **framer-motion 11** — toda a coreografia (scroll-driven via `useScroll`+`useTransform`+`useSpring`)
- **lenis** — smooth scroll (desativado sob `prefers-reduced-motion`)
- **figma-squircle** — path do squircle iOS real (cornerSmoothing 0.6) para os ícones
- WebGL puro (sem three.js) no shader de fundo (`components/ShaderBackdrop.tsx`)

## Como rodar

```bash
npm install
npm run dev        # porta 3200
npm run typecheck && npm run lint
npm run build      # gera out/ (estático) e roda scripts/fix-lang.mjs
```

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`): push na `main` → typecheck + lint + build →
GitHub Pages. Domínio: **https://www.strategilecompany.com.br** (o apex faz 301 para o `www`;
todo link absoluto aponta para o `www`). O `public/CNAME` acompanha o artefato.

### Analytics — Umami self-hosted

Rodando desde 2026-08-31 em https://umami.168-75-103-63.sslip.io (VPS openclaw, contêiner em
`~/umami`, Caddy → `127.0.0.1:3213`). Sem cookie, então o site não precisa de banner de consentimento.

Os valores vivem em `.env.production`, **versionado de propósito**: o `src` do script e o
`data-website-id` aparecem no HTML de todo visitante, logo não são segredo, e versioná-los é o
que faz o deploy do Pages funcionar sem variável cadastrada no Actions. Senha do admin e do banco
ficam só em `~/umami/.env` na VPS.

`components/Analytics.tsx` injeta o script com
`data-domains=www.strategilecompany.com.br,strategilecompany.com.br` — sem essa trava o preview
local entraria na mesma conta, e o id público serviria para forjar tráfego de fora. O componente
também aceita `NEXT_PUBLIC_GA_ID` (GA4) como alternativa, e não emite nada se nada for configurado.

`components/ClickTracking.tsx` dá nome aos cliques (contato, produto, agentes, site do produto…)
num único ouvinte do documento. O botão "Conhecer" da landing de cada produto leva ao site do app
com `utm_source=strategilecompany&utm_medium=portfolio&utm_campaign=<slug>` (`productSiteHref`) e
dispara o evento `site_produto` com o produto.

Operação em `~/umami/README.md`. Backup do banco: diário às 07:58 por `~/scripts/cron/umami-backup.sh`, retenção 14 dias em `~/backups/umami` (T-009, concluído 2026-08-31).

## Arquitetura

```
lib/products.ts            # junta os 17 produtos de lib/catalog/ e expõe os helpers
lib/catalog/               # comercio.ts, servicos.ts, familia.ts: cores, copy PT/EN, público, stack, site
lib/vitrine.ts             # ordem dos ícones na tela inicial, passeio do topo e públicos ("Para quem")
lib/site.ts                # host canônico, contatos, rotas e helper de hreflang
lib/agentes.ts             # VITRINE_URL + 3 cartas estáticas PT/EN da divisão de agentes (sem fetch, sem preço)
lib/i18n/                  # dicionário PT/EN + LanguageProvider (rota > localStorage > navigator)
app/robots.ts, sitemap.ts  # SEO gerado a partir de lib/site.ts
app/en/**                  # o site inteiro em inglês, com URL própria
components/icons/AppIcon.tsx       # ícones em squircle iOS (glifo por slug)
components/device/IphoneFrame.tsx  # frame de iPhone CSS (telas 390×844 escaladas via ResizeObserver)
components/device/screens.tsx      # 10 telas-mock fiéis aos apps reais
components/device/screens-familia.tsx  # Checkolino e Rotina Infantil + SCREENS com todas as telas
components/device/screens-novos.tsx    # as 5 telas de 12/2026 (animações fx-* em globals.css)
components/home/HomeScene.tsx      # escolhe entre StudioScene (≥1024 px) e PocketScene
components/vitrine/StudioScene.tsx # computador: celular 3D preso à direita, públicos à esquerda
components/vitrine/Phone3D.tsx     # palco: canvas do corpo + tela HTML viva na mesma câmera
components/vitrine/phoneModel.ts   # Three.js: titânio, botões, câmeras, luzes (só no computador)
components/vitrine/PhoneOS.tsx     # tela inicial e abertura dos apps dentro do celular 3D
components/vitrine/PocketScene.tsx # celular: a tela inicial é a própria página
components/vitrine/PocketApp.tsx   # celular: app em tela cheia + folha com o texto
components/home/{Manifesto,Proof,Capabilities,Process,CtaSection}.tsx
components/home/AgentesCallout.tsx # faixa + botão para /agentes entre Capabilities e Process
components/agentes/AgentesPage.tsx # /agentes e /en/agentes: hero, pitch, cartas, CTA para a vitrine
components/StructuredData.tsx      # JSON-LD Organization + WebSite
components/ProductLanding.tsx      # landing por produto (/portfolio/[slug]), com botão para o site do app
app/portfolio/strategile/page.tsx  # página de vendas do Strategile; o slug sai do generateStaticParams de [slug]
components/strategile/             # StrategilePage (servidor, sem framer) + OrderDemo (demonstração clicável)
lib/strategile-demo.ts             # dados inventados e a conta da demonstração
components/automacao/              # /automacao-de-processos (só PT): AutomacaoPage (servidor) + Calculadora
lib/automacao.ts                   # texto da página, conta de horas e mensagem do WhatsApp
components/ShaderBackdrop.tsx      # fragment shader 2D (fbm simplex, ink+gold)
scripts/fix-lang.mjs               # pós-build: <html lang="en"> nas páginas de /en
```

## Gotchas

- **Opacidade em cor (`bone-100/8`) só existe se o passo estiver na escala.** Fora dela o Tailwind
  não gera a classe, sem avisar, e a borda sai quase branca. `8` e `12` estão em `tailwind.config.ts`.

- **Produto novo entra em três lugares:** `lib/catalog/`, `HOME_APPS` ou `DOCK_APPS` em
  `lib/vitrine.ts` e o glifo em `AppIcon.tsx` (mais a tela em `screens-novos.tsx`). A tela inicial
  tem 13 ícones na grade, o convite de três casas e 4 na dock. Um 18º produto cabe se o convite
  encolher para duas casas; acima disso falta lugar.
- **Celular 3D: duas camadas, uma câmera.** O corpo é Three.js e a tela é HTML com CSS 3D.
  1 unidade = 1 px, distância da câmera = `perspective`, ordem `YXZ`, e X e Z com sinal trocado.
  Mudou a transformação de um lado, mude do outro, senão a tela descola do aparelho.
- **O laço 3D dorme.** `Phone3D` só desenha enquanto a mola se move. Animação contínua ali gasta
  bateria de notebook sem ninguém perceber por quê.
- **Sem WebGL ou com movimento reduzido** a cena continua: chassi em CSS, sem giro nem passeio.
- **No celular, abrir um app faz `history.pushState` com a mesma URL**, para o gesto de voltar
  fechar o app. Feche sempre por `history.back()`, nunca só zerando o estado.
- **Importe as telas de `screens-familia.tsx`**, não de `screens.tsx`: é ele que exporta o
  `SCREENS` completo. `screens.tsx` passou do tamanho que as ferramentas de edição remota
  aceitam, então telas novas entram num arquivo à parte e são somadas ali.
- **O HTML estático traz as duas versões do topo** (`lg:hidden` e `hidden lg:block`); depois da
  hidratação fica só a da largura atual. O `h1` do HTML estático é o do celular.
- **A coluna de texto do computador é `pointer-events: none`** e cada bloco religa o clique. Sem
  isso ela cobre o celular 3D e os ícones param de responder.
- Telas-mock são desenhadas em 390×844 px fixos e escaladas — nunca usar unidades relativas
  dentro delas.
- **Metadata por rota.** `generateMetadata` de cada landing precisa declarar `openGraph` e
  `alternates`. Sem isso a página herda o og:url e a og:image da home, e compartilhar um produto
  mostra o card genérico da empresa (bug corrigido em 2026-08-31).
- **`<html lang>` vive num root layout único**, então o Next emite `pt-BR` também em `/en`.
  `scripts/fix-lang.mjs` reescreve o atributo depois do build — é o que o crawler lê.
- As cores de cada produto vêm do código-fonte REAL de cada app: Strategile ciano/slate,
  AppIgreja azul-Bíblia, SmartScan teal+dourado, TantaGrana verde Wise (#163300/#9FE870),
  TaMarkado azul→violeta, Xpid azul, Layer 1 midnight ciano, Roteiro navy/ciano/areia,
  2aFinder laranja `--color-accent` + verde `--color-signal`, Transcribr papel #F6F3ED + âmbar #E2A03F,
  Checkolino verde #12B472/#0A7A4C + âmbar #E8A317, Rotina Infantil menta + creme + rosa.
