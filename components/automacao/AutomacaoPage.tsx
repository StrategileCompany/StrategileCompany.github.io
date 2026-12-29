import Link from 'next/link';
import { Calculadora } from '@/components/automacao/Calculadora';
import { dictionaries } from '@/lib/i18n/dictionary';
import { ANTES_DEPOIS, DUVIDAS_AUTOMACAO, POR_ONDE_COMECAR } from '@/lib/automacao';
import { SOB_MEDIDA_PATH } from '@/lib/sob-medida';

/**
 * Página de busca para quem procura "automação de processos". Componente de
 * servidor: o texto chega pronto no HTML e o único JS próprio é o da calculadora.
 */
export function AutomacaoPage() {
  const { process } = dictionaries.pt;

  return (
    <article className="relative bg-ink-950">
      <section id="inicio" className="relative overflow-hidden px-6 pb-16 pt-28 sm:px-10 lg:pb-24 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20vh] left-[60%] h-[80vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.1]"
          style={{ background: 'radial-gradient(ellipse, #C9A96B 0%, transparent 68%)' }}
        />
        <div className="relative mx-auto max-w-editorial">
          <h1 className="max-w-[16ch] text-balance font-display text-h1 font-light text-bone-50">
            Automação de processos para empresas
          </h1>
          <p className="mt-6 max-w-[48ch] text-pretty text-body-lg text-bone-200/80">
            Digitar de novo, conferir à mão, juntar relatório: calcule as horas que isso toma da sua equipe e veja por
            onde começar.
          </p>
          <a
            href="#calculadora"
            data-evento="automacao_calcular"
            className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
          >
            Calcular as horas <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      <section id="calculadora" className="scroll-mt-20 border-t border-bone-100/10 px-4 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="px-2 sm:px-0">
            <h2 className="text-balance font-display text-h2 font-light text-bone-50">Quanto tempo a tarefa manual toma</h2>
            <p className="mt-5 max-w-[40ch] text-body text-bone-200/75">
              Troque os números pelos da sua empresa. A conta aparece na hora e não pedimos cadastro.
            </p>
          </div>
          <Calculadora />
        </div>
      </section>

      <section id="comecar" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="max-w-[16ch] text-balance font-display text-h2 font-light text-bone-50">
            Por onde começar a automatizar
          </h2>
          <ul>
            {POR_ONDE_COMECAR.map(([titulo, texto]) => (
              <li key={titulo} className="border-t border-bone-100/12 py-6 first:border-t-0 first:pt-0">
                <h3 className="text-body-lg font-medium text-bone-50">{titulo}</h3>
                <p className="mt-1.5 max-w-[54ch] text-body text-bone-200/75">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="exemplos" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-editorial">
          <h2 className="max-w-[18ch] text-balance font-display text-h2 font-light text-bone-50">
            Quatro rotinas que já automatizamos
          </h2>
          <ul className="mt-12 grid gap-x-12 lg:grid-cols-2">
            {ANTES_DEPOIS.map(({ antes, depois, href, produto }) => (
              <li key={href} className="border-t border-bone-100/12 py-7">
                <p className="max-w-[50ch] text-body text-bone-200/70">
                  <span className="text-bone-50">Antes:</span> {antes}
                </p>
                <p className="mt-2 max-w-[50ch] text-body text-bone-100/90">
                  <span className="text-gold-200">Agora:</span> {depois}
                </p>
                <Link
                  href={href}
                  className="mt-2 inline-flex min-h-11 items-center text-body text-gold-200 underline decoration-gold-200/40 underline-offset-8 transition-colors hover:text-gold-100"
                >
                  Conhecer {produto}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[56ch] text-body text-bone-200/75">
            Precisa de telas e regras próprias, além da automação?{' '}
            <Link
              href={SOB_MEDIDA_PATH}
              className="text-gold-200 underline decoration-gold-200/40 underline-offset-4 transition-colors hover:text-gold-100"
            >
              Veja como funciona um sistema sob medida
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="etapas" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-editorial">
          <h2 className="max-w-[18ch] text-balance font-display text-h2 font-light text-bone-50">{process.title}</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((etapa, i) => (
              <li key={etapa.title} className="border-t border-bone-100/12 pt-5">
                <h3 className="text-body-lg font-medium text-bone-50">
                  {i + 1}. {etapa.title}
                </h3>
                <p className="mt-2 text-body text-bone-200/75">{etapa.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="duvidas" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="font-display text-h2 font-light text-bone-50">Perguntas comuns</h2>
          <div>
            {DUVIDAS_AUTOMACAO.map(([pergunta, resposta]) => (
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
            <a
              href="#calculadora"
              data-evento="automacao_calcular"
              className="mt-10 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
            >
              Calcular as horas <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
