import type { CSSProperties, ReactNode } from 'react';
import { StatusBar } from './IphoneFrame';
import { SCREENS as BASE_SCREENS } from './screens';
import { NEW_SCREENS } from './screens-novos';

/**
 * Telas-mock dos apps de família (Checkolino e Rotina Infantil), no mesmo
 * canvas 390×844 de screens.tsx. Ficam num arquivo à parte porque screens.tsx
 * já passa do tamanho que as ferramentas de edição remota aceitam. Cores e
 * textos vêm das telas reais de cada app (landing e capturas das lojas).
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

/* ————————————————— Checkolino — Tarefas de hoje (criança) ————————————————— */

function CheckolinoScreen() {
  const tasks = [
    { t: 'Arrumar a cama', h: '07:30', v: 'R$ 1,00', st: 'ok' },
    { t: 'Escovar os dentes', h: '07:45', v: 'R$ 0,50', st: 'ok' },
    { t: 'Guardar os brinquedos', h: '18:00', v: 'R$ 1,00', st: 'wait' },
    { t: 'Lição de casa', h: '19:00', v: 'R$ 2,00', st: 'todo' },
    { t: 'Separar a mochila', h: '20:30', v: 'R$ 0,50', st: 'todo' },
  ];
  return (
    <div style={{ ...screen, background: '#F3F7F4', color: '#0A2318' }}>
      <StatusBar />
      <div style={{ padding: '6px 20px 0' }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 13, color: '#5A6B63', fontWeight: 600 }}>quinta-feira</div>
            <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: -0.6 }}>Oi, Lucas!</div>
          </div>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              background: '#E6F5EC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            🐢
          </div>
        </Row>
        <div
          style={{
            marginTop: 16,
            borderRadius: 22,
            padding: '18px 20px',
            background: 'linear-gradient(135deg, #12B472, #0A7A4C)',
            color: '#fff',
          }}
        >
          <div style={{ fontSize: 13, opacity: 0.85, fontWeight: 600 }}>Meu saldo</div>
          <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1, marginTop: 2 }}>R$ 47,50</div>
          <Row style={{ marginTop: 10, gap: 8, fontSize: 12.5, fontWeight: 600 }}>
            <span style={{ background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '4px 10px' }}>+ R$ 1,50 hoje</span>
            <span style={{ background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '4px 10px' }}>Faltam R$ 12,50 pra bola</span>
          </Row>
        </div>
        <Row style={{ justifyContent: 'space-between', marginTop: 22, marginBottom: 10 }}>
          <div style={{ fontSize: 17, fontWeight: 800 }}>Tarefas de hoje</div>
          <div style={{ fontSize: 13, color: '#0F9D63', fontWeight: 700 }}>2 de 5</div>
        </Row>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {tasks.map((k) => {
            const ok = k.st === 'ok';
            const wait = k.st === 'wait';
            return (
              <Row
                key={k.t}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: '12px 14px',
                  gap: 12,
                  border: `1px solid ${wait ? '#E8A317' : '#DCE7E1'}`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9,
                    flex: 'none',
                    background: ok ? '#0F9D63' : wait ? '#E8A317' : '#fff',
                    border: ok || wait ? 'none' : '2px solid #DCE7E1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: 15,
                    fontWeight: 800,
                  }}
                >
                  {ok ? '✓' : wait ? '…' : ''}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, textDecoration: ok ? 'line-through' : 'none', opacity: ok ? 0.55 : 1 }}>
                    {k.t}
                  </div>
                  <div style={{ fontSize: 11.5, color: wait ? '#B07A0C' : '#5A6B63', marginTop: 1, fontWeight: 600 }}>
                    {wait ? 'Esperando o papai confirmar' : k.h}
                  </div>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: ok ? '#0F9D63' : '#0A2318' }}>{k.v}</div>
              </Row>
            );
          })}
        </div>
      </div>
      <div style={{ marginTop: 'auto', padding: '0 20px 30px' }}>
        <Row
          style={{
            justifyContent: 'space-around',
            background: '#fff',
            borderRadius: 20,
            padding: '12px 0',
            border: '1px solid #DCE7E1',
            fontSize: 11.5,
            fontWeight: 700,
            color: '#5A6B63',
          }}
        >
          <span style={{ color: '#0F9D63' }}>Hoje</span>
          <span>Vitrine</span>
          <span>Extrato</span>
          <span>Desempenho</span>
        </Row>
      </div>
    </div>
  );
}

/* ————————————————— Rotina Infantil — Agora (criança) ————————————————— */

function RotinaInfantilScreen() {
  const pots = [
    { v: 48, l: 'Gastar', bg: '#E3EEFB', c: '#2F6FCB', e: '🎁' },
    { v: 14, l: 'Reserva', bg: '#EEE6F8', c: '#7B4FC2', e: '☂️' },
    { v: 25, l: 'Sementinha', bg: '#E3F4E8', c: '#2E8B57', e: '🌱' },
    { v: 9, l: 'Dízimo', bg: '#FBE4EA', c: '#C2416B', e: '❤️' },
  ];
  return (
    <div style={{ ...screen, background: '#F7F6FB', color: '#1F2340' }}>
      <StatusBar />
      <div style={{ padding: '6px 18px 0' }}>
        <Row style={{ gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              background: '#fff',
              border: '1px solid #E4E2EE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            H
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>Olá, Helena! 🌈</div>
            <div style={{ fontSize: 12.5, color: '#6E6F86' }}>Segunda · inicie e conclua para ganhar ⭐</div>
          </div>
        </Row>
        <Row
          style={{
            marginTop: 14,
            background: '#fff',
            borderRadius: 18,
            padding: '12px 14px',
            gap: 12,
            border: '1px solid #ECEAF3',
          }}
        >
          <span style={{ fontSize: 26 }}>🐣</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>10 dias seguidos</div>
            <div style={{ fontSize: 11.5, color: '#2F6FCB', fontWeight: 700, marginTop: 1 }}>Tartaruga em 4 dias cumpridos</div>
          </div>
        </Row>
        <Row
          style={{
            marginTop: 12,
            background: '#FFF3C9',
            borderRadius: 18,
            padding: '12px 14px',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 26 }}>⭐</span>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#7A4B00', lineHeight: 1 }}>12</div>
            <div style={{ fontSize: 11.5, color: '#7A4B00', fontWeight: 600 }}>conquistei</div>
          </div>
        </Row>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7, marginTop: 10 }}>
          {pots.map((p) => (
            <div key={p.l} style={{ background: p.bg, borderRadius: 14, padding: '9px 4px', textAlign: 'center' }}>
              <div style={{ fontSize: 16 }}>{p.e}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: p.c }}>{p.v}</div>
              <div style={{ fontSize: 10.5, color: '#6E6F86', fontWeight: 600 }}>{p.l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, background: '#fff', borderRadius: 18, padding: '14px', border: '1px solid #ECEAF3' }}>
          <div style={{ fontSize: 15, fontWeight: 800 }}>🎯 Meu próximo prêmio</div>
          <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>Brinquedo novo</div>
          <div style={{ height: 10, borderRadius: 5, background: '#E7F6EC', marginTop: 8, overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', background: '#2EBD59', borderRadius: 5 }} />
          </div>
          <div style={{ fontSize: 12, color: '#2E8B57', fontWeight: 700, marginTop: 6 }}>Deu certo! Você já pode resgatar.</div>
        </div>
        <div
          style={{
            marginTop: 12,
            borderRadius: 18,
            padding: '14px',
            border: '2px solid #E8336D',
            background: '#fff',
          }}
        >
          <div style={{ fontSize: 11, letterSpacing: 1.2, color: '#E8336D', fontWeight: 800 }}>A SEGUIR</div>
          <Row style={{ justifyContent: 'space-between', marginTop: 4 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>Brincar</div>
              <div style={{ fontSize: 12.5, color: '#6E6F86' }}>15:00–16:30</div>
            </div>
            <div
              style={{
                background: '#E8336D',
                color: '#fff',
                borderRadius: 12,
                padding: '10px 16px',
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              ▶ Iniciar
            </div>
          </Row>
        </div>
      </div>
      <Row
        style={{
          marginTop: 'auto',
          justifyContent: 'space-around',
          padding: '10px 0 30px',
          fontSize: 12,
          fontWeight: 700,
          color: '#6E6F86',
          background: '#fff',
          borderTop: '1px solid #ECEAF3',
        }}
      >
        <span style={{ color: '#2F6FCB' }}>Minha Rotina</span>
        <span>Pais</span>
      </Row>
    </div>
  );
}

/** Todas as telas do portfólio: screens.tsx, os apps de família e screens-novos.tsx. */
export const SCREENS: Record<string, () => JSX.Element> = {
  ...BASE_SCREENS,
  checkolino: CheckolinoScreen,
  'rotina-infantil': RotinaInfantilScreen,
  ...NEW_SCREENS,
};
