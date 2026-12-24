import Link from 'next/link';
import { MontarMensagem } from '@/components/sob-medida/MontarMensagem';
import { dictionaries } from '@/lib/i18n/dictionary';
import { DUVIDAS, EXEMPLOS, SINAIS } from '@/lib/sob-medida';

/**
 * Página de busca para quem procura "sistema sob medida". Componente de
 * servidor: o texto chega pronto no HTML e o único JS próprio é o da mensagem.
 */
export function SobMedidaPage() {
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
            Sistema sob medida para a sua empresa
          </h1>
          <p className="mt-6 max-w-[48ch] text-pretty text-body-lg text-bone-200/80">
            Quando a planilha não dá mais conta e o sistema pronto não encaixa, construímos o que falta: telas,
            aplicativos, integrações e automações feitos para a sua rotina.
          </p>
          <a
            href="#mensagem"
            data-evento="sob_medida_comecar"
            className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
          >
            Contar o que preciso <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      <section id="sinais" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="max-w-[16ch] text-balance font-display text-h2 font-light text-bone-50">
            Sinais de que a planilha não dá mais conta
          </h2>
          <ul>
            {SINAIS.map(([titulo, texto]) => (
              <li key={titulo} className="border-t border-bone-100/12 py-6 first:border-t-0 first:pt-0">
                <h3 className="text-body-lg font-medium text-bone-50">{titulo}</h3>
                <p className="mt-1.5 max-w-[54ch] text-body text-bone-200/75">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="mensagem" className="scroll-mt-20 border-t border-bone-100/10 px-4 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="px-2 sm:px-0">
            <h2 className="text-balance font-display text-h2 font-light text-bone-50">Comece por duas respostas</h2>
            <p className="mt-5 max-w-[40ch] text-body text-bone-200/75">
              Marque o que se parece com o seu caso e a mensagem sai pronta. Não pedimos cadastro.
            </p>
          </div>
          <MontarMensagem />
        </div>
      </section>

      <section id="exemplos" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-editorial">
          <h2 className="max-w-[18ch] text-balance font-display text-h2 font-light text-bone-50">
            O que já construímos e está em uso
          </h2>
          <ul className="mt-12 grid gap-x-12 lg:grid-cols-2">
            {EXEMPLOS.map(({ titulo, texto, href, produto }) => (
              <li key={href} className="border-t border-bone-100/12 py-7">
                <h3 className="text-body-lg font-medium text-bone-50">{titulo}</h3>
                <p className="mt-1.5 max-w-[50ch] text-body text-bone-200/75">{texto}</p>
                <Link
                  href={href}
                  className="mt-2 inline-flex min-h-11 items-center text-body text-gold-200 underline decoration-gold-200/40 underline-offset-8 transition-colors hover:text-gold-100"
                >
                  Conhecer {produto}
                </Link>
              </li>
            ))}
          </ul>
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
            <a
              href="#mensagem"
              data-evento="sob_medida_comecar"
              className="mt-10 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
            >
              Contar o que preciso <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
