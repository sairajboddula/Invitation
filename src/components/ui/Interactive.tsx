import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { gsap, isFinePointer, prefersReducedMotion } from '../../lib/motion';
import { imgSrcSet, imgUrl } from '../../lib/format';

/** Pulls its child gently towards the pointer — a "magnetic" hover. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer || prefersReducedMotion) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/** Subtle 3-D tilt following the pointer, with a moving sheen. */
export function Tilt({ children, className = '', max = 8, style }: { children: ReactNode; className?: string; max?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer || prefersReducedMotion) return;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 1000 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * max * 2);
      rx(-py * max * 2);
      el.style.setProperty('--sheen-x', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--sheen-y', `${(py + 0.5) * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [max]);
  return (
    <div ref={ref} className={`tilt ${className}`} style={style}>
      {children}
    </div>
  );
}

/**
 * Lazy, responsive image with an elegant shimmer placeholder and a graceful
 * fallback (an ornamental panel) if a photo ever fails to load.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  eager = false,
  width = 1200,
  curtain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  eager?: boolean;
  width?: number;
  /** Render a gilded curtain used by `curtainReveal`. */
  curtain?: boolean;
}) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setState('loaded');
  }, []);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {state !== 'loaded' && (
        <div className={`absolute inset-0 ${state === 'error' ? 'img-fallback' : 'img-shimmer'}`} aria-hidden="true" />
      )}
      {state !== 'error' && (
        <img
          ref={imgRef}
          src={imgUrl(src, width)}
          srcSet={imgSrcSet(src)}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          {...({ fetchpriority: eager ? 'high' : 'auto' } as Record<string, string>)}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-1000 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {curtain && <div className="img-curtain" aria-hidden="true" />}
    </div>
  );
}
