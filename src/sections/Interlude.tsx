import { Marigold } from '../components/ornaments/Marigold';
import { Mandala } from '../components/ornaments/Mandala';
import { SplitText } from '../components/ui/SplitText';
import { useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

type Props = {
  /** Colour of the section above, so the seam is invisible. */
  from: string;
  /** Colour of the section below. */
  to: string;
  quote: string;
  telugu?: string;
};

/**
 * A film intertitle between chapters. Background melts from one chapter's
 * colour into the next, while a golden thread is drawn outward from a
 * turning medallion and the quote writes itself in with the scroll.
 */
export function Interlude({ from, to, quote, telugu }: Props) {
  const ref = useGsap<HTMLElement>(({ el, q }) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: 0.8 } });
    tl.fromTo(q('.il-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0)
      .fromTo(q('.il-medal'), { rotate: -120, scale: 0.3, opacity: 0 }, { rotate: 60, scale: 1, opacity: 1, ease: 'none', duration: 1 }, 0)
      .fromTo(q('.il-medal .draw-path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 0.9, stagger: 0.001 }, 0)
      .fromTo(q('.il-telugu'), { opacity: 0, letterSpacing: '0.6em' }, { opacity: 1, letterSpacing: '0.08em', ease: 'none', duration: 0.6 }, 0.1);
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[72svh] items-center justify-center overflow-clip px-6 py-24 sm:min-h-[90svh]"
      style={{ background: `linear-gradient(to bottom, ${from} 0%, ${from} 58%, ${to} 100%)` }}
      aria-label="Interlude"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Marigold tone="orange" className="absolute left-[6%] top-[14%] w-14 opacity-80 drop-shadow-xl sm:w-24" data-speed="1.4" />
        <Marigold tone="yellow" className="absolute right-[9%] top-[30%] w-10 opacity-70 blur-[1px] sm:w-16" data-speed="-0.8" />
        <Marigold tone="rose" className="absolute bottom-[26%] left-[16%] hidden w-12 opacity-60 blur-[2px] sm:block" data-speed="2.2" />
        <Marigold tone="orange" className="absolute bottom-[32%] right-[18%] w-8 opacity-70 sm:w-12" data-speed="0.6" />
      </div>
      <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        {telugu && <p className="il-telugu font-deva text-lg text-gold-300 sm:text-2xl">{telugu}</p>}
        <div className="my-8 flex w-[min(90vw,56rem)] items-center gap-4 sm:my-10">
          <span className="il-line h-px flex-1 origin-right bg-gradient-to-l from-gold-300 to-transparent" />
          <div className="il-medal h-16 w-16 shrink-0 text-gold-300 sm:h-24 sm:w-24">
            <Mandala draw rings={5} className="h-full w-full" weight={1.4} />
          </div>
          <span className="il-line h-px flex-1 origin-left bg-gradient-to-r from-gold-300 to-transparent" />
        </div>
        <SplitText
          as="p"
          text={quote}
          by="words"
          variant="fade"
          scrub
          stagger={0.06}
          className="font-display text-[1.9rem] font-light italic leading-snug text-gold-100 sm:text-5xl lg:text-6xl"
        />
      </div>
    </section>
  );
}
