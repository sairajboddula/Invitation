import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out' });

export { gsap, ScrollTrigger };

const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches;

/** Evaluated once at start-up; the whole experience adapts to this. */
export const prefersReducedMotion = mq('(prefers-reduced-motion: reduce)');
export const isFinePointer = mq('(hover: hover) and (pointer: fine)');
export const isMobile = () => mq('(max-width: 767px)');

export const EASE = {
  royal: 'expo.out',
  silk: 'power4.inOut',
  soft: 'sine.inOut',
} as const;
