import type { CSSProperties, ReactNode } from 'react';
import { StatusBar } from './IphoneFrame';

/**
 * Telas-mock dos seis apps que entraram na vitrine em 12/2026, no mesmo canvas
 * 390×844 das outras. Cores vêm dos tokens de cada projeto; nomes e números
 * são fictícios. As animações (classes `fx-*`) moram em globals.css e repetem
 * o gesto principal de cada app: ouvir, ler o código, medir, desenhar, limpar.
 */

const SYS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const screen: CSSProperties = {
  width: 390,
  height: 844,
  display: 'flex',
  flexDirection: 'column',
  fontFamily: SYS,
  overflow: 'hidden',
};

function Row({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ display: 'flex', alignItems: 'center', ...style }}>{children}</div>;
}

/* ————————————————— Atendalis: pedido aceito por voz ————————————————— */

function AtendalisScreen() {
  const wave = [14, 26, 40, 22, 48, 34, 54, 30, 44, 20, 36, 24, 12];
  const slots = [
    { h: '09:00', n: 'Rafael M.', s: 'Corte', c: '#059669', b: '#ECFDF5', l: 'Confirmado' },
    { h: '09:40', n: 'Diego A.', s: 'Barba', c: '#059669', b: '#ECFDF5', l: 'Confirmado' },
    { h: '10:20', n: 'Livre', s: 'Toque para bloquear', c: '#655A64', b: '#F2EEF2', l: '' },
    { h: '11:00', n: 'Bruno T.', s: 'Corte e barba', c: '#B45309', b: '#FFFBEB', l: 'Aguardando' },
  ];
  return (
    <div style={{ ...screen, background: '#F7F5F7', color: '#231A22' }}>
      <StatusBar />
      <Row style={{ justifyContent: 'space-between', padding: '8px 20px 0' }}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6 }}>Hoje</div>
          <div style={{ fontSize: 13, color: '#655A64' }}>7 horários, 2 na fila</div>
        </div>
        <span style={{ background: '#34102F', color: '#fff', borderRadius: 99, padding: '8px 14px', fontSize: 13, fontWeight: 600 }}>
          Fila · 2
        </span>
      </Row>

      <div style={{ margin: '16px 16px 0', borderRadius: 26, background: 'linear-gradient(150deg,#5A2354,#34102F)', color: '#fff', padding: 20 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, color: '#FFB693', fontWeight: 700 }}>Novo pedido</span>
          <span style={{ fontSize: 13, color: '#D9C3D5' }}>agora</span>
        </Row>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, letterSpacing: -0.4 }}>Lucas, 10:20</div>
        <div style={{ fontSize: 15, color: '#E7D6E4', marginTop: 2 }}>Corte · 40 min</div>
        <Row style={{ justifyContent: 'center', gap: 6, height: 60, marginTop: 16 }}>
          {wave.map((h, i) => (
            <span key={i} className="fx-wave" style={{ width: 6, height: h, borderRadius: 3, background: '#FFB693', animationDelay: `${i * -0.11}s` }} />
          ))}
        </Row>
        <div className="fx-heard" style={{ textAlign: 'center', fontSize: 18, fontWeight: 700, marginTop: 10 }}>
          “Jarvis, aceitar”
        </div>
        <Row style={{ gap: 10, marginTop: 16 }}>
          <span style={{ flex: 1.4, textAlign: 'center', background: '#fff', color: '#34102F', borderRadius: 14, padding: '13px 0', fontWeight: 700, fontSize: 15 }}>
            Aceitar
          </span>
          <span style={{ flex: 1, textAlign: 'center', border: '1px solid rgba(255,255,255,.35)', borderRadius: 14, padding: '12px 0', fontSize: 15 }}>
            Outro horário
          </span>
        </Row>
      </div>

      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
        {slots.map((s) => (
          <Row key={s.h} style={{ background: '#fff', border: '1px solid #E3DBE2', borderRadius: 16, padding: '12px 14px', gap: 14 }}>
            <span style={{ fontSize: 16, fontWeight: 800, width: 48 }}>{s.h}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{s.n}</div>
              <div style={{ fontSize: 12.5, color: '#655A64' }}>{s.s}</div>
            </div>
            {s.l && (
              <span style={{ fontSize: 11.5, fontWeight: 700, color: s.c, background: s.b, borderRadius: 99, padding: '5px 10px' }}>{s.l}</span>
            )}
          </Row>
        ))}
      </div>
    </div>
  );
}

/* ————————————————— passLand: portaria com leitura do QR ————————————————— */

/** Desenho de QR estável (não é um código válido, só a textura dele). */
function FakeQr({ size, color }: { size: number; color: string }) {
  const n = 17;
  const cells: ReactNode[] = [];
  const finder = (x: number, y: number) => (x < 5 && y < 5) || (x > n - 6 && y < 5) || (x < 5 && y > n - 6);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (!finder(x, y) && (x * 7 + y * 11 + x * y * 3) % 5 < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.03" height="1.03" />);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} fill={color} aria-hidden>
      {cells}
      {[
        [0, 0],
        [n - 5, 0],
        [0, n - 5],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x + 0.4} y={y + 0.4} width="4.2" height="4.2" rx="1" fill="none" stroke={color} strokeWidth=".8" />
          <rect x={x + 1.5} y={y + 1.5} width="2" height="2" rx=".5" />
        </g>
      ))}
    </svg>
  );
}

function PasslandScreen() {
  return (
    <div style={{ ...screen, background: '#0B1020', color: '#fff' }}>
      <StatusBar dark />
      <Row style={{ justifyContent: 'space-between', padding: '8px 20px 0' }}>
        <div>
          <div style={{ fontSize: 13, color: '#8AA0FF', fontWeight: 600 }}>Portaria principal</div>
          <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: -0.5 }}>Congresso de Jovens</div>
        </div>
      </Row>
      <div style={{ position: 'relative', margin: '20px auto 0', width: 262, height: 262, borderRadius: 32, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <FakeQr size={196} color="#0B1020" />
        <span className="fx-scan" style={{ position: 'absolute', left: 18, right: 18, top: 30, height: 4, borderRadius: 2, background: '#3B5BFF', boxShadow: '0 0 26px 9px rgba(59,91,255,.45)' }} />
      </div>
      <Row style={{ margin: '20px 16px 0', padding: 16, gap: 14, borderRadius: 22, background: '#141A2E', border: '1px solid rgba(22,217,163,.4)' }}>
        <span style={{ width: 46, height: 46, borderRadius: 23, background: '#16D9A3', color: '#0B1020', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>Ana Beatriz</div>
          <div style={{ fontSize: 13, color: '#A5B0CC' }}>2º lote · dia 1 de 3 · kit a retirar</div>
        </div>
      </Row>
      <div style={{ margin: '12px 16px 0', padding: 18, borderRadius: 22, background: '#141A2E' }}>
        <Row style={{ justifyContent: 'space-between', fontSize: 14 }}>
          <span style={{ color: '#A5B0CC' }}>Já entraram</span>
          <b style={{ fontVariantNumeric: 'tabular-nums' }}>318 de 460</b>
        </Row>
        <div style={{ height: 10, borderRadius: 5, background: '#25304F', marginTop: 12, overflow: 'hidden' }}>
          <div className="fx-fill" style={{ width: '69%', height: '100%', borderRadius: 5, background: 'linear-gradient(90deg,#3B5BFF,#16D9A3)' }} />
        </div>
        <Row style={{ gap: 10, marginTop: 18 }}>
          {[
            ['Kits entregues', '274'],
            ['Cortesias', '22'],
            ['Faltam', '142'],
          ].map(([l, v]) => (
            <div key={l} style={{ flex: 1 }}>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{v}</div>
              <div style={{ fontSize: 12, color: '#A5B0CC' }}>{l}</div>
            </div>
          ))}
        </Row>
      </div>
      <div style={{ margin: '16px 16px 0', borderRadius: 18, background: '#3B5BFF', padding: '16px 0', textAlign: 'center', fontSize: 16, fontWeight: 700 }}>
        Ler próximo ingresso
      </div>
    </div>
  );
}

/* ————————————————— ConsultorIA: Índice de Saúde ————————————————— */

function ConsultoriaScreen() {
  const signals = [
    { t: 'Prazo de recebimento longo', d: 'Você recebe em 47 dias e paga em 28', c: '#F2716B' },
    { t: 'Margem bruta apertada', d: '31% sobre a venda líquida', c: '#F0B455' },
    { t: 'Despesa fixa sob controle', d: 'Cresceu menos do que a venda', c: '#4CC38A' },
  ];
  return (
    <div style={{ ...screen, background: '#06070A', color: '#EEF2F8' }}>
      <StatusBar dark />
      <div style={{ padding: '8px 20px 0' }}>
        <div style={{ fontSize: 25, fontWeight: 700, letterSpacing: -0.6 }}>Diagnóstico</div>
        <div style={{ fontSize: 13.5, color: '#98A3B5' }}>DRE e balanço do último ano</div>
      </div>
      <div style={{ margin: '14px 16px 0', borderRadius: 26, background: 'linear-gradient(180deg,#151A23,#0E1218)', border: '1px solid rgba(255,255,255,.08)', padding: '20px 0 18px', textAlign: 'center', position: 'relative' }}>
        <svg width="240" height="138" viewBox="0 0 240 138" style={{ display: 'block', margin: '0 auto' }} aria-hidden>
          <path d="M22 124 A98 98 0 0 1 218 124" fill="none" stroke="#232A36" strokeWidth="17" strokeLinecap="round" />
          <path className="fx-gauge" pathLength={100} d="M22 124 A98 98 0 0 1 218 124" fill="none" stroke="#6AA6FF" strokeWidth="17" strokeLinecap="round" strokeDasharray="64 100" />
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 78, fontSize: 58, fontWeight: 700, letterSpacing: -2 }}>64</div>
        <div style={{ fontSize: 14, color: '#98A3B5', marginTop: 10 }}>Índice de Saúde, de 0 a 100</div>
      </div>
      <Row style={{ gap: 10, margin: '12px 16px 0' }}>
        {[
          ['Venda para empatar', 'R$ 182 mil', 'por mês'],
          ['Ciclo do dinheiro', '61 dias', 'até voltar ao caixa'],
        ].map(([l, v, d]) => (
          <div key={l} style={{ flex: 1, background: '#101319', border: '1px solid rgba(255,255,255,.07)', borderRadius: 20, padding: 15 }}>
            <div style={{ fontSize: 12.5, color: '#98A3B5' }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 5, letterSpacing: -0.5 }}>{v}</div>
            <div style={{ fontSize: 12, color: '#7B8699', marginTop: 1 }}>{d}</div>
          </div>
        ))}
      </Row>
      <div style={{ margin: '20px 20px 8px', fontSize: 15, fontWeight: 700 }}>O que corrigir primeiro</div>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        {signals.map((s) => (
          <Row key={s.t} style={{ gap: 13, background: '#101319', borderRadius: 18, padding: '14px 15px' }}>
            <span style={{ width: 11, height: 11, borderRadius: 6, background: s.c, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{s.t}</div>
              <div style={{ fontSize: 13, color: '#98A3B5', marginTop: 1 }}>{s.d}</div>
            </div>
          </Row>
        ))}
      </div>
    </div>
  );
}

/* ————————————————— Prumo: o mapa sendo desenhado ————————————————— */

function PrumoScreen() {
  const lanes = ['Vendas', 'Estoque', 'Financeiro'];
  const node = (x: number, y: number, t: string, tone = '#FFFFFF', ink = '#1B2126') => (
    <g key={t}>
      <rect x={x} y={y} width="104" height="46" rx="10" fill={tone} stroke="#C2C8CD" />
      <text x={x + 52} y={y + 28} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ink} fontFamily={SYS}>
        {t}
      </text>
    </g>
  );
  return (
    <div style={{ ...screen, background: '#F4F5F6', color: '#1B2126' }}>
      <StatusBar />
      <div style={{ padding: '8px 20px 0' }}>
        <div style={{ fontSize: 13, color: '#6B7680' }}>Comercial › Pedidos</div>
        <Row style={{ justifyContent: 'space-between', marginTop: 2 }}>
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>Pedido de venda</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#B06A12', background: '#F6EAD7', borderRadius: 99, padding: '6px 11px' }}>Em revisão</span>
        </Row>
      </div>
      <div style={{ margin: '16px 14px 0', background: '#fff', border: '1px solid #D2D7DB', borderRadius: 18, overflow: 'hidden' }}>
        <svg width="360" height="438" viewBox="0 0 360 438" aria-hidden style={{ display: 'block' }}>
          {lanes.map((l, i) => (
            <g key={l}>
              <rect x="0" y={i * 146} width="360" height="146" fill={i % 2 ? '#F4F5F6' : '#FFFFFF'} />
              <rect x="0" y={i * 146} width="30" height="146" fill="#1E3A5F" />
              <text transform={`translate(20 ${i * 146 + 73}) rotate(-90)`} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#fff" fontFamily={SYS}>
                {l}
              </text>
            </g>
          ))}
          <g fill="none" stroke="#A8762C" strokeWidth="2.6" strokeLinejoin="round">
            <path className="fx-draw" pathLength={1} d="M154 73 H200" />
            <path className="fx-draw" pathLength={1} style={{ animationDelay: '.5s' }} d="M252 96 V170 H102 V196" />
            <path className="fx-draw" pathLength={1} style={{ animationDelay: '1s' }} d="M154 219 H216" />
            <path className="fx-draw" pathLength={1} style={{ animationDelay: '1.5s' }} d="M256 259 V316 H102 V342" />
            <path className="fx-draw" pathLength={1} style={{ animationDelay: '2s' }} d="M154 365 H200" />
          </g>
          {node(50, 50, 'Receber pedido')}
          {node(200, 50, 'Conferir dados')}
          {node(50, 196, 'Separar itens')}
          <g>
            <path d="M256 179 L296 219 L256 259 L216 219 Z" fill="#F5ECDC" stroke="#A8762C" strokeWidth="1.6" />
            <text x="256" y="223" textAnchor="middle" fontSize="12" fontWeight="700" fill="#8A5F1E" fontFamily={SYS}>
              Tem saldo?
            </text>
          </g>
          {node(50, 342, 'Emitir nota')}
          {node(200, 342, 'Liberar entrega', '#E3EFEA', '#1F6B52')}
        </svg>
      </div>
      <div style={{ margin: '14px 14px 0', background: '#fff', borderRadius: 18, border: '1px solid #E0E3E6', padding: 16 }}>
        <div style={{ fontSize: 13, color: '#6B7680' }}>Gerado a partir de</div>
        <div style={{ fontSize: 15, fontWeight: 600, marginTop: 3 }}>Entrevista com o setor comercial</div>
        <div style={{ fontSize: 13, color: '#6B7680', marginTop: 2 }}>3 setores, 6 etapas, 1 decisão</div>
      </div>
      <Row style={{ gap: 10, margin: '14px 14px 0' }}>
        <span style={{ flex: 1, textAlign: 'center', background: '#1B2126', color: '#F4F5F6', borderRadius: 13, padding: '14px 0', fontSize: 15, fontWeight: 600 }}>Editar mapa</span>
        <span style={{ flex: 1, textAlign: 'center', border: '1px solid #D2D7DB', background: '#fff', borderRadius: 13, padding: '13px 0', fontSize: 15, fontWeight: 600 }}>Levar ao draw.io</span>
      </Row>
    </div>
  );
}

/* ————————————————— Limpa Dever: a folha perdendo as respostas ————————————————— */

function Worksheet({ answered }: { answered: boolean }) {
  const sums: [string, string, string][] = [
    ['24 + 13 =', '37', '1'],
    ['58 − 21 =', '37', '2'],
    ['16 + 45 =', '61', '3'],
    ['90 − 34 =', '56', '4'],
  ];
  return (
    <div style={{ width: 306, height: 432, background: answered ? '#EFE6D2' : '#FFFFFF', padding: '26px 24px', color: '#1F2937', position: 'relative' }}>
      <div style={{ fontSize: 13 }}>Nome: ______________________</div>
      <div style={{ fontSize: 19, fontWeight: 800, marginTop: 18 }}>Resolva as contas</div>
      {sums.map(([q, a, k]) => (
        <Row key={k} style={{ marginTop: 26, fontSize: 21, gap: 12 }}>
          <span style={{ fontWeight: 700, color: '#0F766E', width: 20 }}>{k})</span>
          <span>{q}</span>
          <span style={{ width: 66, height: 32, borderBottom: '2px solid #1F2937', textAlign: 'center', color: '#2B4DB3', fontFamily: '"Comic Sans MS", "Segoe Print", cursive', fontSize: 25, lineHeight: '30px', transform: 'rotate(-2deg)' }}>
            {answered ? a : ''}
          </span>
        </Row>
      ))}
      <div style={{ marginTop: 34, fontSize: 14, color: '#4B5563' }}>Desenhe a sua resposta preferida no verso.</div>
    </div>
  );
}

function LimpaDeverScreen() {
  return (
    <div style={{ ...screen, background: '#F0FAF8', color: '#134E4A' }}>
      <StatusBar />
      <div style={{ padding: '8px 22px 0' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6 }}>Folha pronta</div>
        <div style={{ fontSize: 14, color: '#4B7F79', marginTop: 2 }}>Matemática, 1 página e o gabarito</div>
      </div>
      <div style={{ position: 'relative', width: 306, height: 432, margin: '22px auto 0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 22px 44px rgba(19,78,74,.2)' }}>
        <Worksheet answered={false} />
        <div className="fx-wipe" style={{ position: 'absolute', inset: 0 }}>
          <Worksheet answered />
        </div>
        <span className="fx-wipe-line" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 4, background: '#F59E0B', boxShadow: '0 0 24px 8px rgba(245,158,11,.4)' }} />
      </div>
      <Row style={{ justifyContent: 'center', gap: 26, marginTop: 20, fontSize: 14, fontWeight: 600 }}>
        <span>✓ Fundo branco</span>
        <span>✓ Tamanho A4</span>
      </Row>
      <div style={{ margin: '20px 20px 0', borderRadius: 18, background: '#0F766E', color: '#fff', textAlign: 'center', padding: '17px 0', fontSize: 17, fontWeight: 700 }}>Imprimir folha</div>
      <div style={{ margin: '10px 20px 0', borderRadius: 18, background: '#fff', border: '1px solid #BFE3DD', textAlign: 'center', padding: '16px 0', fontSize: 16, fontWeight: 600 }}>Ver o gabarito</div>
    </div>
  );
}

/* ————————————————— Bip TV: os cartões da criança ————————————————— */

function BipTvScreen() {
  const cards = [
    { t: 'Dinossauros', c: '#7BC67E', e: '🦕' },
    { t: 'Fundo do mar', c: '#59B6E8', e: '🐙' },
    { t: 'Fazenda', c: '#FFD23F', e: '🐮' },
  ];
  return (
    <div style={{ ...screen, background: '#FFF6E6', color: '#3A2E5C' }}>
      <StatusBar />
      <div style={{ padding: '8px 22px 0' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>Tocando agora</div>
        <div style={{ fontSize: 14, color: '#786C98' }}>Cartão lido na sala</div>
      </div>
      <div style={{ margin: '34px 20px 0', position: 'relative' }}>
        <svg width="350" height="34" viewBox="0 0 350 34" style={{ position: 'absolute', top: -29 }} aria-hidden>
          <path d="M140 3 L175 33 L210 3" fill="none" stroke="#3A2E5C" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ position: 'relative', background: '#FF8A3D', borderRadius: 34, padding: 17 }}>
          <div style={{ height: 196, borderRadius: 21, background: 'linear-gradient(#8FD3F4 0 58%,#7BC67E 58%)', position: 'relative', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', right: 28, top: 20, width: 44, height: 44, borderRadius: 22, background: '#FFD23F' }} />
            <span className="fx-hop" style={{ position: 'absolute', left: 104, bottom: 24, fontSize: 92, lineHeight: 1 }}>🦕</span>
          </div>
        </div>
      </div>
      <div style={{ margin: '20px 20px 0', background: '#fff', borderRadius: 24, padding: 18 }}>
        <Row style={{ justifyContent: 'space-between', fontSize: 15, fontWeight: 700 }}>
          <span>Tempo de hoje</span>
          <span>24 de 40 min</span>
        </Row>
        <div style={{ height: 14, borderRadius: 7, background: '#EFE8F7', marginTop: 12, overflow: 'hidden' }}>
          <div className="fx-fill" style={{ width: '60%', height: '100%', borderRadius: 7, background: '#FF8A3D' }} />
        </div>
      </div>
      <div style={{ margin: '22px 22px 10px', fontSize: 17, fontWeight: 800 }}>Cartões da Clara</div>
      <Row style={{ gap: 11, padding: '0 20px' }}>
        {cards.map((c, i) => (
          <div key={c.t} className={i === 0 ? 'fx-bip' : undefined} style={{ flex: 1, background: '#fff', borderRadius: 20, padding: 9, textAlign: 'center' }}>
            <div style={{ height: 74, borderRadius: 13, background: c.c, fontSize: 42, lineHeight: '74px' }}>{c.e}</div>
            <div style={{ margin: '10px auto 0', width: 46 }}>
              <FakeQr size={46} color="#3A2E5C" />
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, margin: '8px 0 3px' }}>{c.t}</div>
          </div>
        ))}
      </Row>
    </div>
  );
}

export const NEW_SCREENS: Record<string, () => JSX.Element> = {
  atendalis: AtendalisScreen,
  passland: PasslandScreen,
  consultoria: ConsultoriaScreen,
  prumo: PrumoScreen,
  'limpa-dever': LimpaDeverScreen,
  'bip-tv': BipTvScreen,
};
