import { domMax } from 'framer-motion';

/**
 * Recursos de animação do framer-motion, num pacote à parte.
 * O MotionProvider carrega este arquivo depois da primeira pintura.
 * domMax (e não domAnimation) porque o LangToggle usa layoutId.
 */
const features = domMax;
export default features;
