'use client';

import { useEffect } from 'react';

/**
 * Eventos de clique para o Umami, sem tocar em cada botão.
 *
 * Um único ouvinte no documento olha o link clicado e dá a ele um nome de
 * evento estável. É isso que o painel de crescimento conta como conversão:
 *
 *   contato_whatsapp   link para wa.me
 *   contato_email      link mailto:
 *   cta_contato        âncora #contato (botões do topo)
 *   abrir_produto      /portfolio/<slug>/   (data: { produto, origem })
 *   agentes            /agentes/
 *   sistema_sob_medida /sistema-sob-medida/
 *   sob_medida_comecar botões da página de sistema sob medida que levam à mensagem
 *   automacao_processos /automacao-de-processos/
 *   automacao_calcular botões da página de automação que levam à calculadora
 *   vitrine_agentes    vitrine externa dos agentes
 *   site_produto       botão "Conhecer" da landing do produto (data: { produto, origem })
 *   demo_strategile    toque na demonstração do Strategile (data: { produto = o que foi tocado, origem })
 *   link_externo       qualquer outro domínio (data: { destino })
 *
 * Um elemento pode forçar o nome com data-evento="..." (e o produto com
 * data-produto). Sem o script do Umami carregado (preview local, bloqueador)
 * a chamada simplesmente não acontece.
 */

type Umami = { track: (event: string, data?: Record<string, string>) => void };

function origemDoClique(el: Element): string {
  if (el.closest('footer')) return 'rodape';
  if (el.closest('header')) return 'topo';
  const secao = el.closest('section[id]');
  return secao?.id || location.pathname;
}

export function classificarClique(href: string, host: string): { nome: string; dados?: Record<string, string> } | null {
  let url: URL;
  try {
    url = new URL(href, `https://${host}/`);
  } catch {
    return null;
  }
  if (url.protocol === 'mailto:') return { nome: 'contato_email' };
  if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) return { nome: 'contato_whatsapp' };
  if (url.hostname === host) {
    if (url.hash === '#contato') return { nome: 'cta_contato' };
    const produto = url.pathname.match(/\/portfolio\/([a-z0-9-]+)\/?$/i);
    if (produto) return { nome: 'abrir_produto', dados: { produto: produto[1] } };
    if (/\/agentes\/?$/.test(url.pathname)) return { nome: 'agentes' };
    if (/\/sistema-sob-medida\/?$/.test(url.pathname)) return { nome: 'sistema_sob_medida' };
    if (/\/automacao-de-processos\/?$/.test(url.pathname)) return { nome: 'automacao_processos' };
    return null;
  }
  if (url.hostname.startsWith('agentes.')) return { nome: 'vitrine_agentes' };
  if (url.protocol.startsWith('http')) return { nome: 'link_externo', dados: { destino: url.hostname } };
  return null;
}

export function ClickTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const umami = (window as unknown as { umami?: Umami }).umami;
      if (!umami || !(e.target instanceof Element)) return;
      const marcado = e.target.closest('[data-evento]');
      if (marcado) {
        const produto = marcado.getAttribute('data-produto');
        umami.track(marcado.getAttribute('data-evento') || 'clique', {
          ...(produto ? { produto } : {}),
          origem: origemDoClique(marcado),
        });
        return;
      }
      const link = e.target.closest('a[href]');
      if (!link) return;
      const evento = classificarClique(link.getAttribute('href') || '', location.hostname);
      if (!evento) return;
      umami.track(evento.nome, { ...evento.dados, origem: origemDoClique(link) });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
