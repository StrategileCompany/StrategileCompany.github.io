'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import {
  LIMITES,
  TAREFAS,
  calcular,
  horasPorMes,
  lerCusto,
  lerNumero,
  limparCusto,
  mensagemAutomacao,
  whatsappAutomacao,
} from '@/lib/automacao';

const numero = (n: number) => n.toLocaleString('pt-BR');

/**
 * Três números e a tela diz quantas horas a tarefa ocupa por ano. Nada é
 * enviado: a conta fica no aparelho até a pessoa mandar a mensagem.
 */
export function Calculadora() {
  const [pessoas, setPessoas] = useState('3');
  const [minutos, setMinutos] = useState('60');
  const [custo, setCusto] = useState('');
  const [tarefa, setTarefa] = useState<string>();

  const conta = {
    pessoas: lerNumero(pessoas, LIMITES.pessoas),
    minutos: lerNumero(minutos, LIMITES.minutos),
    custoHora: lerCusto(custo),
  };
  const { horasMes, horasAno, custoAno } = calcular(conta);

  return (
    <div className="rounded-3xl border border-bone-100/12 bg-ink-900/60 p-5 sm:p-9">
      <fieldset>
        <legend className="text-body-lg text-bone-50">Qual tarefa toma mais tempo?</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {TAREFAS.map((opcao) => {
            const ativa = opcao === tarefa;
            return (
              <button
                key={opcao}
                type="button"
                aria-pressed={ativa}
                onClick={() => setTarefa(ativa ? undefined : opcao)}
                className={cn(
                  'min-h-11 rounded-full border px-4 py-2 text-body-sm transition-colors',
                  ativa
                    ? 'border-gold-200 bg-gold-200 text-ink-950'
                    : 'border-bone-100/20 text-bone-100/85 hover:border-bone-100/50',
                )}
              >
                {opcao}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <Campo rotulo="Pessoas nessa tarefa" valor={pessoas} aoMudar={setPessoas} max={LIMITES.pessoas} />
        <Campo rotulo="Minutos por dia, cada" valor={minutos} aoMudar={setMinutos} max={LIMITES.minutos} />
        <Campo rotulo="Custo da hora em R$ (opcional)" valor={custo} aoMudar={setCusto} max={LIMITES.custoHora} centavos />
      </div>

      <div aria-live="polite" className="mt-8 border-t border-bone-100/12 pt-6">
        {horasAno > 0 ? (
          <>
            <p className="text-body text-bone-200/75">Essa tarefa ocupa hoje cerca de</p>
            <p className="mt-1 font-display text-h2 font-light text-gold-200">{numero(horasAno)} horas por ano</p>
            <p className="mt-2 text-body text-bone-100/85">
              {horasMes === 0 ? 'Dá' : horasMes === 1 ? 'É' : 'São'} {horasPorMes(horasMes)}
              {custoAno > 0 && <>, ou R$&nbsp;{numero(custoAno)} por ano em tempo de equipe</>}.
            </p>
          </>
        ) : (
          <p className="text-body text-bone-200/75">Preencha as pessoas e os minutos para ver a conta.</p>
        )}
      </div>

      <div className="mt-6 border-t border-bone-100/12 pt-6">
        <p className="text-body-sm text-bone-200/70">Sua mensagem</p>
        <p className="mt-2 whitespace-pre-line text-body text-bone-50">{mensagemAutomacao(conta, tarefa)}</p>
        <a
          href={whatsappAutomacao(conta, tarefa)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
        >
          Enviar no WhatsApp <span aria-hidden>↗</span>
        </a>
        <p className="mt-3 text-caption text-bone-200/65">
          Conta com 21 dias úteis por mês. Ela mostra o tempo gasto hoje, não uma economia garantida.
        </p>
      </div>
    </div>
  );
}

function Campo({
  rotulo,
  valor,
  aoMudar,
  max,
  centavos = false,
}: {
  rotulo: string;
  valor: string;
  aoMudar: (valor: string) => void;
  max: number;
  centavos?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col justify-between gap-2">
      <label htmlFor={id} className="text-body-sm text-bone-200/80">
        {rotulo}
      </label>
      <input
        id={id}
        inputMode={centavos ? 'decimal' : 'numeric'}
        autoComplete="off"
        value={valor}
        onChange={(e) => {
          if (centavos) {
            aoMudar(limparCusto(e.target.value, max));
            return;
          }
          const limpo = e.target.value.replace(/\D/g, '');
          aoMudar(limpo === '' ? '' : String(lerNumero(limpo, max)));
        }}
        className="min-h-13 w-full rounded-2xl border border-bone-100/20 bg-ink-950 px-4 text-body-lg text-bone-50 focus:border-gold-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
      />
    </div>
  );
}
