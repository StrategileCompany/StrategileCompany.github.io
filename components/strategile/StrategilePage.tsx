import type { ReactNode } from 'react';
import { OrderDemo } from '@/components/strategile/OrderDemo';
import { cn } from '@/lib/cn';
import { STRATEGILE_WHATSAPP } from '@/lib/strategile-venda';

/**
 * Página de vendas do Strategile, para dono de rede de lojas (só em português).
 *
 * Um único próximo passo: o WhatsApp. É componente de servidor de propósito: o
 * texto chega pronto no HTML, sem animação de entrada, e o único JS próprio da
 * página é o da demonstração.
 *
 * Regra de conteúdo: só o que o produto já faz (.docs/PRODUTO.md do Strategile),
 * sem preço, sem nome de cliente e sem resultado que não foi medido.
 */

const CIANO = '#22D3EE';

function BotaoWhatsapp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a
      href={STRATEGILE_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100',
        className,
      )}
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}

export function StrategilePage() {
  return (
    <article className="relative bg-ink-950">
      {/* ——— Abertura ——— */}
      <section id="inicio" className="relative overflow-hidden px-6 pb-14 pt-28 sm:px-10 lg:pb-20 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20vh] left-[60%] h-[80vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.1]"
          style={{ background: `radial-gradient(ellipse, ${CIANO} 0%, transparent 68%)` }}
        />
        <div className="relative mx-auto max-w-editorial">
          <p className="text-body-sm text-bone-200/70">
            <span className="font-medium" style={{ color: CIANO }}>
              Strategile
            </span>
            , para redes de lojas
          </p>
          <h1 className="mt-5 max-w-[14ch] text-balance font-display text-h1 font-light text-bone-50">
            Compre só o que falta na loja
          </h1>
          <p className="mt-6 max-w-[46ch] text-pretty text-body-lg text-bone-200/80">
            O Strategile lê o sistema que você já usa e monta o pedido: quanto comprar de cada produto, o que trazer da
            loja onde está sobrando e por quê. Você confere, muda o que quiser e fecha.
          </p>
          <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-4 sm:flex-row sm:items-center">
            <BotaoWhatsapp className="w-full sm:w-auto">Falar no WhatsApp</BotaoWhatsapp>
            <a
              href="#demonstracao"
              className="inline-flex min-h-11 items-center text-body text-bone-100/85 underline decoration-bone-100/30 underline-offset-8 transition-colors hover:text-bone-50"
            >
              Testar aqui mesmo, sem cadastro
            </a>
          </div>
        </div>
      </section>

      {/* ——— Demonstração ——— */}
      <section id="demonstracao" className="relative scroll-mt-20 px-4 pb-24 sm:px-10 lg:pb-36">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="px-2 sm:px-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-balance font-display text-h2 font-light text-bone-50">Monte um pedido agora</h2>
            <p className="mt-5 max-w-[44ch] text-body text-bone-200/75">
              Toque num produto para ver de onde saiu a quantidade. Depois mude o número e veja se vai faltar ou sobrar.
            </p>
            <p className="mt-4 hidden max-w-[44ch] text-body text-bone-200/75 lg:block">
              Na sua rede a conta é a mesma, feita com a venda e o estoque de cada loja sua.
            </p>
          </div>
          <div>
            <OrderDemo />
            <div className="mt-6 flex flex-col items-center gap-3 text-center">
              <BotaoWhatsapp className="w-full sm:w-auto">Ver com os meus produtos</BotaoWhatsapp>
            </div>
          </div>
        </div>
      </section>

      {/* ——— As três dores ——— */}
      <section id="dores" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-editorial">
          <h2 className="max-w-[18ch] text-balance font-display text-h2 font-light text-bone-50">
            Onde a compra de uma rede perde dinheiro
          </h2>

          <Dor
            titulo="Uma loja compra o que a outra tem parado"
            texto="Antes de sugerir a compra, o Strategile procura sobra nas outras lojas. O que dá para transferir já sai descontado do pedido, com a loja de origem e a quantidade."
          >
            <Barra rotulo="Loja Praia, sobra" valor="52" largura="68%" cor={CIANO} />
            <Barra rotulo="Loja Centro, falta" valor="76" largura="100%" cor={CIANO} falta />
            <p className="mt-5 text-body-sm text-bone-200/70">Trazer 52 e comprar só 24.</p>
          </Dor>

          <Dor
            titulo="O pedido sai da memória de quem compra"
            texto="A quantidade vem da venda dos últimos 90 dias, do estoque e do que já está a caminho. A conta fica aberta, então o comprador confia, corrige quando sabe de algo a mais e não depende de planilha."
          >
            <dl className="text-body tabular-nums text-bone-100/90">
              {[
                ['Vende até a próxima compra', '288'],
                ['Tem e já está a caminho', '− 144'],
              ].map(([nome, valor]) => (
                <div key={nome} className="flex justify-between gap-4 py-2">
                  <dt className="text-bone-200/70">{nome}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
              <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-bone-100/20 pt-4">
                <dt>Comprar</dt>
                <dd className="text-[1.75rem] font-medium leading-none tracking-tight" style={{ color: CIANO }}>
                  144
                </dd>
              </div>
            </dl>
          </Dor>

          <Dor
            titulo="Cada fornecedor manda o preço de um jeito"
            texto="Você abre a cotação e o fornecedor responde pelo celular ou pela planilha. O Strategile coloca os preços lado a lado, marca o menor de cada item e separa um pedido por fornecedor."
          >
            <table className="w-full text-body tabular-nums text-bone-100/90">
              <thead>
                <tr className="text-left text-caption text-bone-200/65">
                  <th className="pb-2 font-normal">Item</th>
                  {['A', 'B', 'C'].map((f) => (
                    <th key={f} className="pb-2 text-right font-normal">
                      <span className="sr-only">Fornecedor </span>
                      {f}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COTACAO.map(({ item, precos }) => {
                  const menor = Math.min(...precos);
                  return (
                    <tr key={item} className="border-t border-bone-100/12">
                      <th scope="row" className="py-3 text-left font-normal text-bone-200/75">
                        {item}
                      </th>
                      {precos.map((preco, i) => (
                        <td key={i} className="py-3 pl-2 text-right">
                          {preco === menor ? (
                            <strong className="font-medium" style={{ color: CIANO }}>
                              {preco.toFixed(2).replace('.', ',')}
                            </strong>
                          ) : (
                            <span className="text-bone-200/65">{preco.toFixed(2).replace('.', ',')}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Dor>
          <p className="mt-10 text-caption text-bone-200/60">Lojas, fornecedores e números de exemplo.</p>
        </div>
      </section>

      {/* ——— O resto do sistema, em uma linha cada ——— */}
      <section id="tambem" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="max-w-[14ch] text-balance font-display text-h2 font-light text-bone-50">
            E a venda, no mesmo lugar
          </h2>
          <ul>
            {TAMBEM.map(([titulo, texto]) => (
              <li key={titulo} className="border-t border-bone-100/12 py-6 first:border-t-0 first:pt-0">
                <h3 className="text-body-lg font-medium text-bone-50">{titulo}</h3>
                <p className="mt-1.5 max-w-[54ch] text-body text-bone-200/75">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Dúvidas ——— */}
      <section id="duvidas" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="font-display text-h2 font-light text-bone-50">Antes de chamar</h2>
          <div>
            {DUVIDAS.map(([pergunta, resposta]) => (
              <details key={pergunta} className="group border-b border-bone-100/12">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-body-lg text-bone-50 [&::-webkit-details-marker]:hidden">
                  {pergunta}
                  <span
                    aria-hidden
                    className="shrink-0 text-2xl font-light leading-none text-bone-200/60 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[58ch] pb-6 text-body text-bone-200/75">{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Fechamento ——— */}
      <section id="comecar" className="relative overflow-hidden border-t border-bone-100/10 px-6 py-24 sm:px-10 lg:py-36">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08]"
          style={{ background: `radial-gradient(ellipse, ${CIANO} 0%, transparent 65%)` }}
        />
        <div className="relative mx-auto max-w-editorial text-center">
          <h2 className="mx-auto max-w-[18ch] text-balance font-display text-h1 font-light text-bone-50">
            Veja o próximo pedido da sua rede
          </h2>
          <p className="mx-auto mt-6 max-w-[42ch] text-balance text-body-lg text-bone-200/75">
            Conte quantas lojas você tem e qual sistema usa.
          </p>
          <BotaoWhatsapp className="mt-10 w-full sm:w-auto">Falar no WhatsApp</BotaoWhatsapp>
        </div>
      </section>
    </article>
  );
}

const COTACAO = [
  { item: 'Argamassa', precos: [26.4, 27.9, 28.5] },
  { item: 'Disjuntor', precos: [36.2, 34.9, 35.7] },
  { item: 'Veda-rosca', precos: [6.6, 6.3, 5.9] },
];

const TAMBEM: [string, string][] = [
  [
    'Metas por loja e por vendedor',
    'Cada um acompanha a sua no celular, com o ranking da equipe e o que já vendeu no mês. No Android e no iPhone.',
  ],
  [
    'Orçamentos que ninguém retornou',
    'Os orçamentos do seu sistema viram uma fila com o próximo contato marcado e o motivo de cada venda perdida.',
  ],
  [
    'Perguntas em português',
    'Escreva ou fale: “quais produtos não vendem há 90 dias na Loja Norte?”. A resposta vem em tabela ou gráfico.',
  ],
];

const DUVIDAS: [string, string][] = [
  [
    'Preciso trocar de sistema?',
    'Não. O Strategile trabalha ao lado do sistema que você já usa. Ele lê vendas, estoque e compras, e não altera nada lá dentro.',
  ],
  [
    'Funciona com o sistema da minha loja?',
    'Depende de como o seu sistema guarda os dados. Diga no WhatsApp qual você usa e respondemos se a ligação já existe ou o que ela exige.',
  ],
  [
    'Ele compra sozinho?',
    'Não. Ele sugere e explica, e o comprador decide. O pedido pronto sai em planilha, para mandar ao fornecedor ou importar no seu sistema.',
  ],
  [
    'Vale para quem tem uma loja só?',
    'A sugestão de compra e a cotação valem. O ganho da transferência aparece a partir da segunda loja.',
  ],
];

function Dor({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) {
  return (
    <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:items-center lg:gap-20">
      <div>
        <h3 className="max-w-[22ch] text-balance font-display text-h3 text-bone-50">{titulo}</h3>
        <p className="mt-4 max-w-[52ch] text-pretty text-body text-bone-200/75">{texto}</p>
      </div>
      <div className="rounded-3xl bg-ink-900 p-6 sm:p-8">{children}</div>
    </div>
  );
}

function Barra({
  rotulo,
  valor,
  largura,
  cor,
  falta,
}: {
  rotulo: string;
  valor: string;
  largura: string;
  cor: string;
  falta?: boolean;
}) {
  return (
    <div className="mt-5 first:mt-0">
      <div className="flex items-baseline justify-between gap-4 text-body">
        <span className="text-bone-200/75">{rotulo}</span>
        <span className="text-[1.5rem] font-medium tabular-nums tracking-tight text-bone-50">{valor}</span>
      </div>
      <div
        className={cn('mt-2 h-4 rounded-full', falta && 'border border-dashed border-bone-100/45')}
        style={falta ? undefined : { width: largura, background: cor }}
      />
    </div>
  );
}
