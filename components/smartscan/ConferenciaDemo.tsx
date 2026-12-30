'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { SMARTSCAN_WHATSAPP } from '@/lib/smartscan-venda';
import { CAIXAS, FORA_DA_NOTA, NOTA, conferir, textoSituacao, type Situacao } from '@/lib/smartscan-demo';

const COR: Record<Situacao, string> = {
  certo: 'bg-[#D5F2EC] text-[#0A4F4A]',
  falta: 'bg-[#FBE3C8] text-[#7A3D00]',
  sobra: 'bg-[#FBE3C8] text-[#7A3D00]',
  fora: 'bg-[#F9D9D6] text-[#8A1C12]',
};

/**
 * Demonstração clicável: cada toque bipa uma caixa e a nota se confere sozinha.
 * Toques contam no Umami como demo_smartscan; o WhatsApp do fim, como contato.
 */
export function ConferenciaDemo() {
  const [lidas, setLidas] = useState(0);
  const [cega, setCega] = useState(false);

  const linhas = conferir(lidas);
  const fim = lidas === CAIXAS.length;
  const mostrarNota = !cega || fim;
  const ultima = lidas > 0 ? [...NOTA, FORA_DA_NOTA].find((i) => i.id === CAIXAS[lidas - 1]) : undefined;
  const problemas = linhas.filter((l) => l.situacao !== 'certo').length;

  let aviso = `O caminhão trouxe ${CAIXAS.length} caixas. Bipe a primeira.`;
  if (fim) aviso = `Terminou: ${problemas} diferenças para resolver antes de assinar a nota.`;
  else if (ultima) aviso = ultima.naNota > 0 ? `Lido: ${ultima.nome}.` : `${ultima.nome} não está nesta nota.`;
  const alerta = !fim && ultima?.naNota === 0;

  return (
    <div className="overflow-hidden rounded-3xl bg-bone-50 text-ink-900 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      <div className="px-5 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-h3 text-ink-950">Conferir a nota</h3>
          <p className="text-caption text-ink-400">Exemplo com dados inventados</p>
        </div>
        <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-body-sm text-ink-500">
          <input
            type="checkbox"
            checked={cega}
            data-evento="demo_smartscan"
            data-produto="cega"
            onChange={(e) => setCega(e.target.checked)}
            className="h-5 w-5 shrink-0 accent-[#0A4F4A] [color-scheme:light]"
          />
          Esconder a quantidade da nota
        </label>
      </div>

      <ul>
        {linhas.map((linha) => (
          <li key={linha.id} className="flex items-center gap-4 border-t border-ink-950/10 px-5 py-4 sm:px-8">
            <span className="min-w-0 flex-1">
              <span className="block text-body font-medium leading-snug text-ink-950">{linha.nome}</span>
              {/* Em andamento, item a menos ainda não é falta: a carga não acabou. */}
              {(fim || linha.situacao === 'fora' || (mostrarNota && linha.situacao !== 'falta')) && (
                <span className={cn('mt-1.5 inline-block rounded-full px-3 py-0.5 text-caption font-medium', COR[linha.situacao])}>
                  {textoSituacao(linha)}
                </span>
              )}
            </span>
            <span className="shrink-0 text-right tabular-nums">
              <span className="text-[1.625rem] font-medium leading-none tracking-tight text-ink-950">{linha.lido}</span>
              {mostrarNota && linha.naNota > 0 && <span className="text-body-sm text-ink-400"> de {linha.naNota}</span>}
            </span>
          </li>
        ))}
      </ul>

      <div className="bg-bone-200 px-5 py-6 sm:px-8">
        <p
          aria-live="polite"
          className={cn('min-h-[3.25rem] text-body', alerta ? 'font-medium text-[#8A1C12]' : 'text-ink-500')}
        >
          {aviso}
        </p>
        {fim ? (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={SMARTSCAN_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-ink-950 px-8 py-4 text-center text-body font-medium text-bone-50 transition-colors hover:bg-ink-700"
            >
              Usar na minha loja <span aria-hidden>↗</span>
            </a>
            <button
              type="button"
              data-evento="demo_smartscan"
              data-produto="recomecar"
              onClick={() => setLidas(0)}
              className="min-h-11 text-body text-ink-500 underline decoration-ink-500/40 underline-offset-8 hover:text-ink-950"
            >
              Conferir de novo
            </button>
          </div>
        ) : (
          <button
            type="button"
            data-evento="demo_smartscan"
            data-produto="bipar"
            onClick={() => setLidas((n) => Math.min(CAIXAS.length, n + 1))}
            className="mt-3 min-h-13 w-full rounded-full bg-ink-950 px-8 py-4 text-body font-medium text-bone-50 transition-colors hover:bg-ink-700"
          >
            Bipar caixa {lidas + 1} de {CAIXAS.length}
          </button>
        )}
      </div>
    </div>
  );
}
