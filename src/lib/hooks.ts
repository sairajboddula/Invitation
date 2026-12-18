import { useEffect, useLayoutEffect, useRef, useState, type DependencyList, type RefObject } from 'react';
import { gsap, prefersReducedMotion } from './motion';

/**
 * Runs GSAP code scoped to a container and reverts everything on unmount.
 * The callback is skipped for reduced-motion users (content stays static).
 */
export function useGsap<T extends HTMLElement>(
  cb: (self: { el: T; q: (sel: string) => Element[] }) => void | (() => void),
  deps: DependencyList = [],
  opts: { allowReduced?: boolean } = {},
): RefObject<T> {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || (prefersReducedMotion && !opts.allowReduced)) return;
    let cleanup: void | (() => void);
    const ctx = gsap.context(() => {
      cleanup = cb({ el, q: gsap.utils.selector(el) });
    }, el);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Animates every `.draw-path` inside `el` as if drawn by a pen. */
export function drawPaths(el: Element, vars: gsap.TweenVars = {}) {
  // Rectangular frames scale non-uniformly, so they unfold from the centre instead of being stroked.
  const frames = el.querySelectorAll('.frame-svg');
  if (frames.length) {
    gsap.fromTo(frames, { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2, ease: 'expo.inOut', scrollTrigger: vars.scrollTrigger });
  }
  const paths = el.querySelectorAll('.draw-path');
  if (!paths.length) return null;
  return gsap.fromTo(
    paths,
    { strokeDashoffset: 1, strokeDasharray: 1 },
    { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: 0.06, ...vars },
  );
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mql = window.matchMedia(q);
    const on = () => setM(mql.matches);
    mql.addEventListener('change', on);
    return () => mql.removeEventListener('change', on);
  }, [q]);
  return m;
}

/**
 * Gilded curtain reveal: a gold panel rises over the frame, the photograph
 * appears behind it, then the panel lifts away as the image settles from a zoom.
 */
export function curtainReveal(target: Element, opts: { scrollTrigger?: ScrollTrigger.Vars; delay?: number } = {}) {
  const curtain = target.querySelector('.img-curtain');
  const img = target.querySelector('img');
  if (!curtain || !img) return null;
  const tl = gsap.timeline({ scrollTrigger: opts.scrollTrigger, delay: opts.delay ?? 0 });
  tl.set(img, { autoAlpha: 0 })
    .fromTo(curtain, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.8, ease: 'expo.inOut' })
    .set(img, { clearProps: 'opacity,visibility' })
    .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2, ease: 'expo.out', clearProps: 'transform' })
    .to(curtain, { scaleY: 0, transformOrigin: '50% 0%', duration: 1, ease: 'expo.inOut' }, '<');
  return tl;
}
