'use client';

import { LazyMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * O site inteiro usa `m.*` (e não `motion.*`) dentro deste LazyMotion.
 *
 * Com `motion.*`, cada página trazia no pacote inicial todo o motor de
 * animação do framer-motion, que o celular precisava baixar e interpretar
 * antes de responder ao toque (Total Blocking Time no PageSpeed mobile).
 * Com `m.*` + recursos carregados sob demanda, o pacote inicial leva só a
 * casca dos componentes; as animações começam assim que o pacote de
 * recursos chega. O texto do hero já sai visível no HTML, então o LCP não
 * espera por ele.
 *
 * `strict` faz o build quebrar em dev se alguém voltar a usar `motion.*`.
 */
const loadFeatures = () => import('./motion/features').then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
