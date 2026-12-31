'use client';

import { useState } from 'react';
import { APPIGREJA_WHATSAPP } from '@/lib/appigreja-venda';
import {
  CAMPOS,
  CULTO_EXEMPLO,
  MISSOES,
  REDIZIMA,
  fecharCulto,
  lerCentavos,
  reais,
  semSimbolo,
  type Culto,
} from '@/lib/appigreja-demo';

/**
 * Demonstração: a pessoa troca os valores do culto e a conta se refaz. Nada sai
 * do aparelho. Toque num campo conta no Umami como demo_appigreja, sem o valor.
 */
export function CultoDemo() {
  const [culto, setCulto] = useState<Culto>(CULTO_EXEMPLO);
  const conta = fecharCulto(culto);

  return (
    <div className="overflow-hidden rounded-3xl bg-bone-50 text-ink-900 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      <div className="px-5 pb-6 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-h3 text-ink-950">Culto de domingo</h3>
          <p className="text-caption text-ink-400">Exemplo com valores inventados</p>
        </div>

        {['Dízimos', 'Ofertas'].map((grupo) => (
          <fieldset key={grupo} className="mt-5">
            <legend className="text-body font-medium text-ink-950">{grupo}</legend>
            <div className="mt-2 grid gap-3 min-[380px]:grid-cols-2">
              {CAMPOS.filter((c) => c.grupo === grupo).map(({ id, forma }) => (
                <label key={id} className="block min-w-0 text-body-sm text-ink-500">
                  {forma}
                  <span className="mt-1 flex min-h-13 items-center gap-1.5 rounded-xl border border-ink-950/25 bg-white px-3 focus-within:border-ink-950 focus-within:ring-1 focus-within:ring-ink-950">
                    <span aria-hidden className="text-ink-400">
                      R$
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      value={semSimbolo(culto[id])}
                      data-evento="demo_appigreja"
                      data-produto={id}
                      onFocus={(e) => e.target.select()}
                      onChange={(e) => {
                        const valor = lerCentavos(e.target.value);
                        setCulto((atual) => ({ ...atual, [id]: valor }));
                      }}
                      className="w-full min-w-0 bg-transparent py-3 text-right text-body tabular-nums text-ink-950 outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="bg-bone-200 px-5 py-6 sm:px-8">
        <p className="text-body-sm text-ink-500">Entrou neste culto</p>
        <p aria-live="polite" className="mt-1 break-words text-[1.75rem] font-medium leading-tight min-[380px]:text-[2rem] tracking-tight tabular-nums text-ink-950">
          {reais(conta.total)}
        </p>
        <dl className="mt-4">
          <Linha nome="Na conta do PIX" valor={conta.pix} />
          <Linha nome="No caixa, em dinheiro" valor={conta.dinheiro} />
          <Linha nome={`Redízima, ${REDIZIMA}%`} valor={conta.redizima} />
          <Linha nome={`Missões, ${MISSOES}%`} valor={conta.missoes} />
        </dl>
        <p className="mt-4 text-caption text-ink-500">
          Os percentuais são uma sugestão: no AppIgreja, cada igreja define os seus. O que você digita aqui fica só
          neste aparelho.
        </p>
        <a
          href={APPIGREJA_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-ink-950 px-8 py-4 text-center text-body font-medium text-bone-50 transition-colors hover:bg-ink-700"
        >
          Quero na minha igreja <span aria-hidden>↗</span>
        </a>
      </div>
    </div>
  );
}

function Linha({ nome, valor }: { nome: string; valor: number }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-ink-950/10 py-3">
      <dt className="text-body-sm text-ink-500">{nome}</dt>
      <dd className="text-body font-medium tabular-nums text-ink-950">{reais(valor)}</dd>
    </div>
  );
}
