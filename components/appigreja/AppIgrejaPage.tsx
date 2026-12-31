import { CultoDemo } from '@/components/appigreja/CultoDemo';
import { APPIGREJA_WHATSAPP, DUVIDAS_APPIGREJA, NA_SEMANA } from '@/lib/appigreja-venda';
import { getProductBySlug, productSiteHref } from '@/lib/products';
import { absoluteUrl } from '@/lib/site';

/**
 * Página de vendas do AppIgreja, para pastor e tesoureiro (só em português).
 * Componente de servidor: o único JS próprio é o da demonstração.
 */

const AZUL = '#4FC3F7';

const produto = getProductBySlug('app-igreja');
const SITE = produto && productSiteHref(produto);

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${absoluteUrl('/portfolio/app-igreja/')}#faq`,
  mainEntity: DUVIDAS_APPIGREJA.map(([pergunta, resposta]) => ({
    '@type': 'Question',
    name: pergunta,
    acceptedAnswer: { '@type': 'Answer', text: resposta },
  })),
};

function BotaoWhatsapp() {
  return (
    <a
      href={APPIGREJA_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-bone-50 px-8 py-4 text-center text-body font-medium text-ink-950 transition-colors hover:bg-gold-100 sm:w-auto"
    >
      Falar no WhatsApp <span aria-hidden>↗</span>
    </a>
  );
}

export function AppIgrejaPage() {
  return (
    <article className="relative bg-ink-950">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- JSON-LD estático, sem entrada de usuário
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <section id="inicio" className="relative overflow-hidden px-6 pb-14 pt-28 sm:px-10 lg:pb-20 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20vh] left-[60%] h-[80vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.1]"
          style={{ background: `radial-gradient(ellipse, ${AZUL} 0%, transparent 68%)` }}
        />
        <div className="relative mx-auto max-w-editorial">
          <p className="text-body-sm text-bone-200/70">
            <span className="font-medium" style={{ color: AZUL }}>
              AppIgreja
            </span>
            , sistema e aplicativo para igrejas
          </p>
          <h1 className="mt-5 max-w-[15ch] text-balance font-display text-h1 font-light text-bone-50">
            As contas do culto prontas no mesmo domingo
          </h1>
          <p className="mt-6 max-w-[46ch] text-pretty text-body-lg text-bone-200/80">
            O tesoureiro lança dízimos e ofertas, e o sistema soma, separa PIX de dinheiro e guarda para o relatório do
            mês. Membros, agenda e escalas ficam no mesmo lugar.
          </p>
          <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-4 sm:flex-row sm:items-center">
            <BotaoWhatsapp />
            <a
              href="#demonstracao"
              className="inline-flex min-h-11 items-center text-body text-bone-100/85 underline decoration-bone-100/30 underline-offset-8 transition-colors hover:text-bone-50"
            >
              Testar aqui mesmo, sem cadastro
            </a>
          </div>
        </div>
      </section>

      <section id="demonstracao" className="scroll-mt-20 px-4 pb-24 sm:px-10 lg:pb-36">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="px-2 sm:px-0">
            <h2 className="text-balance font-display text-h2 font-light text-bone-50">Lance um culto agora</h2>
            <p className="mt-5 max-w-[44ch] text-body text-bone-200/75">
              Troque os valores pelos do seu último culto. A soma, a Redízima e as missões se refazem na hora.
            </p>
          </div>
          <CultoDemo />
        </div>
      </section>

      <section id="semana" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="max-w-[14ch] text-balance font-display text-h2 font-light text-bone-50">
            De domingo a domingo
          </h2>
          <ul>
            {NA_SEMANA.map(([titulo, texto]) => (
              <li key={titulo} className="border-t border-bone-100/12 py-6 first:border-t-0 first:pt-0">
                <h3 className="text-body-lg font-medium text-bone-50">{titulo}</h3>
                <p className="mt-1.5 max-w-[54ch] text-body text-bone-200/75">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="duvidas" className="border-t border-bone-100/10 px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-editorial gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="font-display text-h2 font-light text-bone-50">Antes de chamar</h2>
          <div>
            {DUVIDAS_APPIGREJA.map(([pergunta, resposta]) => (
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

      <section id="comecar" className="border-t border-bone-100/10 px-6 py-24 text-center sm:px-10 lg:py-36">
        <h2 className="mx-auto max-w-[18ch] text-balance font-display text-h1 font-light text-bone-50">
          Comece pelo próximo culto
        </h2>
        <p className="mx-auto mb-10 mt-6 max-w-[42ch] text-balance text-body-lg text-bone-200/75">
          Conte quantos membros a igreja tem e o que mais dá trabalho hoje.
        </p>
        <BotaoWhatsapp />
        <p className="mt-6">
          <a
            href={SITE ?? 'https://www.appigreja.com/'}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="site_produto"
            data-produto="app-igreja"
            className="inline-flex min-h-11 items-center text-body text-bone-100/85 underline decoration-bone-100/30 underline-offset-8 transition-colors hover:text-bone-50"
          >
            Ver as telas no site do AppIgreja
          </a>
        </p>
      </section>
    </article>
  );
}
