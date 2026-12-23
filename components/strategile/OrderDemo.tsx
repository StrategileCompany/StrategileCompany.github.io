'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import {
  PERIODOS,
  PRODUTOS_DEMO,
  calcular,
  diasDeCobertura,
  numero,
  reais,
  type Periodo,
  type ProdutoDemo,
} from '@/lib/strategile-demo';

/**
 * Demonstração clicável: o pedido da semana de uma rede inventada.
 *
 * O lojista vê a sugestão, abre a conta que levou a ela e muda o número. Fica
 * num "papel" claro sobre o fundo escuro do site, porque é a imagem da página.
 * Sem framer-motion: a página inteira carrega só este componente de JS próprio.
 *
 * Cada toque leva data-evento="demo_strategile", contado no Umami pelo
 * ClickTracking; o WhatsApp fica fora do componente e conta como contato.
 */
export function OrderDemo() {
  const [dias, setDias] = useState<Periodo>(30);
  const [aberto, setAberto] = useState<string | null>(PRODUTOS_DEMO[0].id);
  const [transferir, setTransferir] = useState(true);
  const [marca, setMarca] = useState<Record<string, number>>({});
  /** Quantidades que a pessoa mudou; o que não está aqui segue a sugestão. */
  const [ajuste, setAjuste] = useState<Record<string, number>>({});

  function seguirSugestao(id: string) {
    setAjuste((atual) => {
      const resto = { ...atual };
      delete resto[id];
      return resto;
    });
  }

  const linhas = PRODUTOS_DEMO.map((p) => {
    const conta = calcular(p, dias, transferir);
    const comprar = ajuste[p.id] ?? conta.sugestao;
    const custo = p.marcas[marca[p.id] ?? maisBarata(p)].custo;
    return { p, conta, comprar, custo };
  });
  const total = linhas.reduce((soma, l) => soma + l.comprar * l.custo, 0);
  const itens = linhas.filter((l) => l.comprar > 0).length;
  // O que a outra loja cobre: com a chave ligada é compra evitada; desligada, é compra repetida.
  const cobertos = PRODUTOS_DEMO.map((p, i) => ({
    un: calcular(p, dias, true).transferir,
    custo: linhas[i].custo,
  }));
  const unidadesCobertas = cobertos.reduce((soma, c) => soma + c.un, 0);
  const valorCoberto = cobertos.reduce((soma, c) => soma + c.un * c.custo, 0);

  return (
    <div className="overflow-hidden rounded-3xl bg-bone-50 text-ink-900 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      <div className="px-5 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-h3 text-ink-950">Pedido da Loja Centro</h3>
          <p className="text-caption text-ink-400">Exemplo com dados inventados</p>
        </div>

        <fieldset className="mt-5">
          <legend className="text-body-sm text-ink-500">Comprar para quantos dias?</legend>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-bone-200 p-1">
            {PERIODOS.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={dias === d}
                data-evento="demo_strategile"
                data-produto="periodo"
                onClick={() => {
                  setDias(d);
                  setAjuste({});
                }}
                className={cn(
                  'min-h-11 rounded-full text-body-sm font-medium transition-colors duration-200',
                  dias === d ? 'bg-ink-950 text-bone-50' : 'text-ink-500 hover:text-ink-950',
                )}
              >
                {d} dias
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <ul>
        {linhas.map(({ p, conta, comprar, custo }) => {
          const estaAberto = aberto === p.id;
          return (
            <li key={p.id} className="border-t border-ink-950/10">
              <button
                type="button"
                aria-expanded={estaAberto}
                aria-controls={`conta-${p.id}`}
                data-evento="demo_strategile"
                data-produto={p.id}
                onClick={() => setAberto(estaAberto ? null : p.id)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-bone-100 sm:px-8"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-medium leading-snug text-ink-950">{p.nome}</span>
                  <span className="mt-0.5 block text-caption text-ink-400">
                    {resumo(p, conta, comprar)}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  {comprar > 0 ? (
                    <>
                      <span className="block text-caption text-ink-400">Comprar</span>
                      <span className="mt-0.5 block text-[1.625rem] font-medium leading-none tracking-tight tabular-nums text-ink-950">
                        {comprar}
                      </span>
                    </>
                  ) : (
                    <span className="block text-body-sm font-medium text-[#0E6B83]">Não comprar</span>
                  )}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    'shrink-0 text-ink-400 transition-transform duration-200',
                    estaAberto && 'rotate-180',
                  )}
                >
                  <svg width="14" height="9" viewBox="0 0 14 9" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m1 1 6 6 6-6" />
                  </svg>
                </span>
              </button>

              <div id={`conta-${p.id}`} hidden={!estaAberto} className="px-5 pb-7 sm:px-8">
                <Conta
                  p={p}
                  dias={dias}
                  conta={conta}
                  transferir={transferir}
                  onTransferir={() => {
                    setTransferir(!transferir);
                    seguirSugestao(p.id);
                  }}
                />

                {p.marcas.length > 1 && (
                  <fieldset className="mt-5">
                    <legend className="text-body-sm text-ink-500">
                      As duas marcas atendem o mesmo cliente. A mais barata vem marcada.
                    </legend>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {p.marcas.map((m, i) => {
                        const escolhida = (marca[p.id] ?? maisBarata(p)) === i;
                        return (
                          <button
                            key={m.nome}
                            type="button"
                            aria-pressed={escolhida}
                            data-evento="demo_strategile"
                            data-produto="marca"
                            onClick={() => setMarca({ ...marca, [p.id]: i })}
                            className={cn(
                              'min-h-11 rounded-xl border px-3 py-2 text-left text-body-sm transition-colors',
                              escolhida
                                ? 'border-ink-950 bg-ink-950 text-bone-50'
                                : 'border-ink-950/20 text-ink-500 hover:border-ink-950/50',
                            )}
                          >
                            <span className="block font-medium">{m.nome}</span>
                            <span className="block tabular-nums">{reais(m.custo)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <Ajuste
                  p={p}
                  dias={dias}
                  comprar={comprar}
                  sugestao={conta.sugestao}
                  transferido={conta.transferir}
                  ignorado={transferir ? 0 : Math.min(conta.precisa, conta.sobra)}
                  custo={custo}
                  onMudar={(q) => setAjuste({ ...ajuste, [p.id]: Math.min(9999, Math.max(0, q)) })}
                  onVoltar={() => seguirSugestao(p.id)}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <dl aria-live="polite" className="grid gap-x-8 gap-y-4 bg-bone-200 px-5 py-6 sm:grid-cols-2 sm:px-8">
        <div>
          <dt className="text-body-sm text-ink-500">
            {itens === 0 ? 'Nada para comprar' : `Pedido com ${itens} ${itens === 1 ? 'produto' : 'produtos'}`}
          </dt>
          <dd className="mt-1 text-[1.625rem] font-medium leading-tight tracking-tight tabular-nums text-ink-950">{reais(total)}</dd>
        </div>
        <div>
          <dt className="text-body-sm text-ink-500">
            {transferir
              ? `${unidadesCobertas} un. vêm da Loja Praia. Compra evitada`
              : `${unidadesCobertas} un. paradas na Loja Praia. Compra repetida`}
          </dt>
          <dd
            className={cn(
              'mt-1 text-[1.625rem] font-medium leading-tight tracking-tight tabular-nums',
              transferir ? 'text-[#0E6B83]' : 'text-[#9A3721]',
            )}
          >
            {reais(valorCoberto)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** Similares: a compra nasce na marca de menor custo, e a pessoa troca se quiser. */
function maisBarata(p: ProdutoDemo): number {
  return p.marcas.reduce((menor, m, i) => (m.custo < p.marcas[menor].custo ? i : menor), 0);
}

function resumo(p: ProdutoDemo, conta: ReturnType<typeof calcular>, comprar: number): string {
  if (comprar === 0 && conta.transferir > 0) return `A ${p.outraLoja?.nome} tem de sobra`;
  if (comprar === 0) return `O estoque dura ${diasDeCobertura(p, 0, conta.transferir)} dias`;
  if (conta.transferir > 0) return `E trazer ${conta.transferir} da ${p.outraLoja?.nome}`;
  if (conta.sobra > 0 && conta.precisa > 0) return `A ${p.outraLoja?.nome} tem ${conta.sobra} de sobra`;
  return `Vende ${numero(p.vendaPorDia)} por dia, tem ${p.estoque}`;
}

function Conta({
  p,
  dias,
  conta,
  transferir,
  onTransferir,
}: {
  p: ProdutoDemo;
  dias: number;
  conta: ReturnType<typeof calcular>;
  transferir: boolean;
  onTransferir: () => void;
}) {
  const linha = 'flex items-baseline justify-between gap-4 py-2';
  return (
    <div className="border-t border-dashed border-ink-950/25 pt-2 text-body-sm">
      <dl className="tabular-nums">
        <div className={linha}>
          <dt>
            Vende em {dias} dias
            <span className="block text-caption text-ink-400">
              {numero(p.vendaPorDia)} por dia, na média dos últimos 90 dias
            </span>
          </dt>
          <dd className="font-medium">{conta.venda}</dd>
        </div>
        <div className={linha}>
          <dt>Tem no estoque</dt>
          <dd className="font-medium">− {p.estoque}</dd>
        </div>
        {p.aCaminho > 0 && (
          <div className={linha}>
            <dt>Já pedido, a caminho</dt>
            <dd className="font-medium">− {p.aCaminho}</dd>
          </div>
        )}
        <div className={cn(linha, 'border-t border-ink-950/15 font-medium text-ink-950')}>
          <dt>{conta.precisa > 0 ? 'Falta' : 'Não falta nada'}</dt>
          <dd>{conta.precisa}</dd>
        </div>
      </dl>

      {p.outraLoja && conta.sobra > 0 && conta.precisa > 0 && (
        <button
          type="button"
          role="switch"
          aria-checked={transferir}
          data-evento="demo_strategile"
          data-produto="transferencia"
          onClick={onTransferir}
          className="mt-2 flex w-full items-center gap-3 rounded-2xl bg-[#D9EEF2] px-4 py-3 text-left text-ink-950"
        >
          <span
            aria-hidden
            className={cn(
              'relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200',
              transferir ? 'bg-[#0E6B83]' : 'bg-ink-950/30',
            )}
          >
            <span
              className={cn(
                'absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-200',
                transferir && 'translate-x-4',
              )}
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium">
              Trazer {Math.min(conta.precisa, conta.sobra)} da {p.outraLoja.nome}
            </span>
            <span className="block text-caption text-ink-500">Lá sobram {conta.sobra} parados</span>
          </span>
          <span className="shrink-0 font-medium tabular-nums">− {conta.transferir}</span>
        </button>
      )}
    </div>
  );
}

function Ajuste({
  p,
  dias,
  comprar,
  sugestao,
  transferido,
  ignorado,
  custo,
  onMudar,
  onVoltar,
}: {
  p: ProdutoDemo;
  dias: number;
  comprar: number;
  sugestao: number;
  transferido: number;
  /** O que a outra loja cobriria e ficou de fora, com a transferência desligada */
  ignorado: number;
  custo: number;
  onMudar: (quantidade: number) => void;
  onVoltar: () => void;
}) {
  const cobertura = diasDeCobertura(p, comprar, transferido);
  const aMais = comprar - sugestao;
  const mudou = aMais !== 0;
  const botao =
    'grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink-950/25 text-xl leading-none text-ink-950 transition-colors hover:border-ink-950 disabled:opacity-35';

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`qtd-${p.id}`} className="text-body-sm font-medium text-ink-950">
          Comprar
          <span className="block text-caption font-normal text-ink-400">{p.unidade}</span>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Diminuir ${p.passo}`}
            data-evento="demo_strategile"
            data-produto="ajuste"
            disabled={comprar === 0}
            onClick={() => onMudar(comprar - p.passo)}
            className={botao}
          >
            −
          </button>
          <input
            id={`qtd-${p.id}`}
            inputMode="numeric"
            autoComplete="off"
            value={comprar}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onMudar(Number(e.target.value.replace(/\D/g, '').slice(0, 4)))}
            className="h-12 w-20 rounded-xl border border-ink-950/25 bg-white text-center text-[1.375rem] font-medium tabular-nums text-ink-950"
          />
          <button
            type="button"
            aria-label={`Aumentar ${p.passo}`}
            data-evento="demo_strategile"
            data-produto="ajuste"
            onClick={() => onMudar(comprar + p.passo)}
            className={botao}
          >
            +
          </button>
        </div>
      </div>

      {/* Régua: a barra é quanto o estoque dura; o traço, a próxima compra. */}
      <div aria-hidden className="relative mt-5 h-3 rounded-full bg-bone-200">
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-300 ease-editorial',
            cobertura < dias ? 'bg-[#B4472E]' : 'bg-[#0E6B83]',
          )}
          style={{ width: `${Math.min(100, (cobertura / (dias * 2)) * 100)}%` }}
        />
        <span className="absolute -bottom-1 -top-1 left-1/2 w-0.5 bg-ink-950" />
      </div>
      <div aria-hidden className="mt-2 text-center text-caption text-ink-400">
        próxima compra
      </div>

      <p aria-live="polite" className="mt-3 text-body-sm text-ink-700">
        {cobertura < dias ? (
          <>
            <strong className="font-medium text-[#9A3721]">Acaba em {cobertura} dias.</strong> A próxima compra é só
            daqui a {dias}.
          </>
        ) : aMais > 0 ? (
          <>
            <strong className="font-medium text-ink-950">Dura {cobertura} dias.</strong> São {aMais} a mais do que
            precisa: {reais(aMais * custo)} parados na prateleira.
          </>
        ) : (
          <>
            <strong className="font-medium text-ink-950">Dura {cobertura} dias.</strong>{' '}
            {ignorado > 0
              ? `Mas ${ignorado} dessas a ${p.outraLoja?.nome} já tem na prateleira.`
              : sugestao === 0 && transferido === 0
                ? 'Comprar agora só prenderia dinheiro.'
                : 'Chega até a próxima compra, sem sobrar.'}
          </>
        )}
      </p>
      {mudou && (
        <button
          type="button"
          onClick={onVoltar}
          className="mt-1 min-h-11 text-body-sm font-medium text-[#0E6B83] underline underline-offset-4"
        >
          Voltar para o sugerido, {sugestao}
        </button>
      )}
    </div>
  );
}
