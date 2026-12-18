import { createElement, useLayoutEffect, useRef, type ElementType } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion';

type Variant = 'rise' | 'blur' | 'fade' | 'flip';

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  charClassName?: string;
  variant?: Variant;
  /** 'scroll' reveals when scrolled into view; 'manual' waits for `play`. */
  mode?: 'scroll' | 'manual';
  play?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Split by words instead of characters (better for long paragraphs). */
  by?: 'chars' | 'words';
  start?: string;
  /** Tie the reveal to scroll position instead of playing once. */
  scrub?: boolean;
};

const FROM: Record<Variant, gsap.TweenVars> = {
  rise: { yPercent: 110, opacity: 0, rotate: 6 },
  blur: { opacity: 0, filter: 'blur(8px)', y: 14 },
  fade: { opacity: 0.08 },
  flip: { rotateX: -90, opacity: 0, transformOrigin: '50% 100%' },
};

/**
 * Character / word reveal. Screen readers get the plain text through
 * aria-label; the animated spans are hidden from assistive tech.
 */
export function SplitText({
  text,
  as = 'div',
  className = '',
  charClassName = '',
  variant = 'rise',
  mode = 'scroll',
  play = false,
  delay = 0,
  stagger = 0.03,
  duration = 1.1,
  by = 'chars',
  start = 'top 85%',
  scrub = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    const targets = el.querySelectorAll<HTMLElement>('[data-split]');
    const ctx = gsap.context(() => {
      if (mode === 'manual' && !play) {
        gsap.set(targets, FROM[variant]);
        return;
      }
      // Animate only the properties this variant actually uses, and clear the
      // blur filter afterwards so finished glyphs carry no filter at all.
      const to: gsap.TweenVars = { opacity: 1 };
      for (const k of Object.keys(FROM[variant])) if (k !== 'opacity' && k !== 'transformOrigin') to[k] = k === 'filter' ? 'blur(0px)' : 0;
      if (variant === 'blur') to.clearProps = 'filter';
      gsap.fromTo(targets, FROM[variant], {
        ...to,
        duration: scrub ? 1 : duration,
        stagger,
        delay: scrub ? 0 : delay,
        ease: scrub ? 'none' : variant === 'fade' ? 'power1.out' : 'expo.out',
        scrollTrigger:
          mode === 'scroll'
            ? scrub
              ? { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 }
              : { trigger: el, start, toggleActions: 'play none none none' }
            : undefined,
      });
    }, el);
    return () => ctx.revert();
  }, [mode, play, variant, delay, stagger, duration, start, scrub, text]);

  const words = text.split(' ');
  const needsMask = variant === 'rise';

  return createElement(
    as,
    { ref, className, 'aria-label': text, style: variant === 'flip' ? { perspective: 600 } : undefined },
    words.map((word, wi) => (
      <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap" style={needsMask ? { overflow: 'hidden', padding: '0.45em 0.4em 0.3em', margin: '-0.45em -0.4em -0.3em' } : undefined}>
        {by === 'words' ? (
          <span data-split className={`inline-block ${charClassName}`}>
            {word}
          </span>
        ) : (
          Array.from(word).map((ch, ci) => (
            <span key={ci} data-split className={`inline-block ${charClassName}`}>
              {ch}
            </span>
          ))
        )}
        {wi < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
      </span>
    )),
  );
}
