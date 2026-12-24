'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { HOJE, PROBLEMAS, mensagemSobMedida, whatsappSobMedida } from '@/lib/sob-medida';

/**
 * Duas escolhas e a mensagem do WhatsApp sai pronta. Quem chega da busca não
 * sabe por onde começar a explicar; o que marcar fica só no aparelho até a
 * própria pessoa enviar.
 */
export function MontarMensagem() {
  const [problema, setProblema] = useState<string>();
  const [hoje, setHoje] = useState<string>();

  return (
    <div className="rounded-3xl border border-bone-100/12 bg-ink-900/60 p-6 sm:p-9">
      <Escolha titulo="O que mais atrapalha hoje?" opcoes={PROBLEMAS} valor={problema} aoEscolher={setProblema} />
      <div className="mt-8">
        <Escolha titulo="Como vocês resolvem isso agora?" opcoes={HOJE} valor={hoje} aoEscolher={setHoje} />
      </div>
      <div className="mt-8 border-t border-bone-100/12 pt-6">
        <p className="text-body-sm text-bone-200/70">Sua mensagem</p>
        <p aria-live="polite" className="mt-2 whitespace-pre-line text-body text-bone-50">
          {mensagemSobMedida(problema, hoje)}
        </p>
        <a
          href={whatsappSobMedida(problema, hoje)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
        >
          Enviar no WhatsApp <span aria-hidden>↗</span>
        </a>
        <p className="mt-3 text-caption text-bone-200/65">Você ainda pode editar o texto antes de enviar.</p>
      </div>
    </div>
  );
}

function Escolha({
  titulo,
  opcoes,
  valor,
  aoEscolher,
}: {
  titulo: string;
  opcoes: readonly string[];
  valor?: string;
  aoEscolher: (valor?: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-body-lg text-bone-50">{titulo}</legend>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {opcoes.map((opcao) => {
          const ativa = opcao === valor;
          return (
            <button
              key={opcao}
              type="button"
              aria-pressed={ativa}
              onClick={() => aoEscolher(ativa ? undefined : opcao)}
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
  );
}
