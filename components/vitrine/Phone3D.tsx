'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SCREEN_H, SCREEN_W } from '@/components/device/IphoneFrame';
import type { PhoneModel, PhonePose } from './phoneModel';

/** Espelha BODY de phoneModel.ts sem puxar o Three.js para este pacote. */
const BODY_W = 414;
const BODY_H = 868;
const DEPTH = 46;
const STIFFNESS = 46;
const DAMPING = 11.5;

type Props = {
  /** Altura do aparelho na página, em px */
  height: number;
  pose: PhonePose;
  accent: string;
  /** Sem giro nem inclinação: prefers-reduced-motion */
  still: boolean;
  label: string;
  children: ReactNode;
};

/**
 * Celular em 3D com tela viva. O corpo de titânio é Three.js num canvas; a tela
 * é HTML comum girado em CSS com a mesma câmera, então continua clicável,
 * nítida e lida por leitor de tela. O laço de desenho só roda enquanto o
 * aparelho se move. Sem WebGL, um chassi em CSS assume o lugar do canvas.
 */
export function Phone3D({ height, pose, accent, still, label, children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'loading' | 'webgl' | 'css'>('loading');

  const scale = height / BODY_H;
  const perspective = height * 2.3;
  const stageW = Math.round(height * 0.92);
  const stageH = Math.round(height * 1.16);

  const live = useRef({
    pos: { rx: 6, ry: still ? pose.ry : 205, rz: 0 } as PhonePose,
    vel: { rx: 0, ry: 0, rz: 0 } as PhonePose,
    target: pose,
    tilt: { rx: 0, ry: 0 },
    model: null as PhoneModel | null,
    raf: 0,
    last: 0,
    accentFrames: 0,
    scale,
    accent,
    still,
    ready: false,
  });
  const wakeRef = useRef<() => void>(() => {});

  // Laço de mola: acorda quando a pose muda e dorme quando ela assenta
  useEffect(() => {
    const s = live.current;
    const draw = () => {
      const { rx, ry, rz } = s.pos;
      if (bodyRef.current) {
        bodyRef.current.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg) scale3d(${s.scale},${s.scale},${s.scale})`;
      }
      if (glareRef.current) glareRef.current.style.transform = `translateX(${ry * 7 - 40}px) rotate(18deg)`;
      s.model?.render(s.pos, s.scale, s.accent);
    };
    const tick = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      let moving = s.accentFrames > 0;
      if (s.accentFrames > 0) s.accentFrames -= 1;
      (['rx', 'ry', 'rz'] as const).forEach((k) => {
        const goal = s.target[k] + (k === 'rz' ? 0 : s.tilt[k]);
        if (s.still) {
          s.pos[k] = goal;
          return;
        }
        const acc = (goal - s.pos[k]) * STIFFNESS - s.vel[k] * DAMPING;
        s.vel[k] += acc * dt;
        s.pos[k] += s.vel[k] * dt;
        if (Math.abs(goal - s.pos[k]) > 0.02 || Math.abs(s.vel[k]) > 0.02) moving = true;
      });
      draw();
      s.raf = moving && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    wakeRef.current = () => {
      if (!s.ready || s.raf) return;
      s.last = performance.now();
      s.raf = requestAnimationFrame(tick);
    };
    const onVisible = () => {
      if (!document.hidden) wakeRef.current();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  // Three.js chega depois da página pronta; se falhar, o chassi CSS entra
  useEffect(() => {
    let dead = false;
    const s = live.current;
    const start = (next: 'webgl' | 'css') => {
      s.ready = true;
      setMode(next);
      wakeRef.current();
    };
    import('./phoneModel')
      .then(async ({ createPhoneModel }) => {
        await document.fonts?.ready;
        if (dead || !canvasRef.current) return;
        s.model = createPhoneModel(canvasRef.current);
        start('webgl');
      })
      .catch(() => {
        if (dead) return;
        s.pos = { ...s.target };
        start('css');
      });
    return () => {
      dead = true;
      s.ready = false;
      s.model?.dispose();
      s.model = null;
    };
  }, []);

  useEffect(() => {
    live.current.scale = scale;
    live.current.model?.resize(stageW, stageH, perspective);
    wakeRef.current();
  }, [scale, stageW, stageH, perspective, mode]);

  useEffect(() => {
    const s = live.current;
    s.target = pose;
    s.still = still;
    if (s.accent !== accent) s.accentFrames = 45;
    s.accent = accent;
    wakeRef.current();
  }, [pose, accent, still]);

  // O aparelho acompanha o ponteiro, de leve
  useEffect(() => {
    if (still || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      live.current.tilt.ry = (e.clientX / window.innerWidth - 0.5) * 14;
      live.current.tilt.rx = (0.5 - e.clientY / window.innerHeight) * 8;
      wakeRef.current();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [still]);

  return (
    <div
      role="group"
      aria-label={label}
      data-phone={mode}
      className="relative"
      style={{ width: BODY_W * scale, height, opacity: mode === 'loading' ? 0 : 1, transition: 'opacity .5s' }}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: stageW, height: stageH, marginLeft: -stageW / 2, marginTop: -stageH / 2, perspective, pointerEvents: 'none' }}
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <div
          ref={bodyRef}
          className="absolute left-1/2 top-1/2"
          style={{ width: BODY_W, height: BODY_H, marginLeft: -BODY_W / 2, marginTop: -BODY_H / 2, transformStyle: 'preserve-3d' }}
        >
          {mode === 'css' && (
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ borderRadius: 66, background: 'linear-gradient(145deg,#8d857a,#3b3834 22%,#6d675e 50%,#2a2825 82%,#8d857a)', padding: 5 }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 61, background: '#050505' }} />
            </div>
          )}
          <div
            className="absolute overflow-hidden"
            style={{
              left: (BODY_W - SCREEN_W) / 2,
              top: (BODY_H - SCREEN_H) / 2,
              width: SCREEN_W,
              height: SCREEN_H,
              borderRadius: 54,
              background: '#000',
              transform: `translateZ(${DEPTH / 2 + 1}px)`,
              backfaceVisibility: 'hidden',
              pointerEvents: 'auto',
            }}
          >
            {children}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-[13px] h-[34px] w-[118px] -translate-x-1/2 rounded-full bg-black" />
            <div
              ref={glareRef}
              aria-hidden
              className="pointer-events-none absolute -top-40 left-0 h-[1200px] w-[170px]"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.055) 40%, rgba(255,255,255,.02) 70%, transparent)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
