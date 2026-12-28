/**
 * Avisa o IndexNow (Bing, Yandex e outros buscadores que participam) sobre as
 * páginas do sitemap, depois do deploy. O Google não participa: para ele vale o
 * sitemap. A chave é pública por definição: prova que o domínio é nosso porque
 * o mesmo valor está em public/<chave>.txt.
 *
 * Uso: node scripts/indexnow.mjs [--simular]
 * Falha aqui nunca derruba a publicação: o site já está no ar.
 */
const SITE = 'https://www.strategilecompany.com.br';
const CHAVE = 'c7a53915de53c84d1be662af6ff0c8b8';
const simular = process.argv.includes('--simular');

export function urlsDoSitemap(xml) {
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return [...new Set(urls)].filter((u) => u.startsWith(`${SITE}/`));
}

async function main() {
  const { readFile } = await import('node:fs/promises');
  const xml = simular
    ? await readFile('out/sitemap.xml', 'utf8')
    : await (await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(15000) })).text();
  const urlList = urlsDoSitemap(xml);
  if (urlList.length === 0) throw new Error('sitemap sem páginas');
  if (simular) {
    console.log(`indexnow: ${urlList.length} páginas seriam avisadas`);
    return;
  }
  const resposta = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: CHAVE, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`indexnow: ${urlList.length} páginas, resposta ${resposta.status}`);
}

main().catch((erro) => console.log(`indexnow: não avisado (${erro.message})`));
