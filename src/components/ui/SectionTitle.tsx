import { gsap } from '../../lib/motion';
import { drawPaths, useGsap } from '../../lib/hooks';
import { Divider } from '../ornaments/Ornaments';
import { SplitText } from './SplitText';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  className?: string;
  /** Roman numeral of the film "chapter", e.g. "III". */
  chapter?: string;
  /** A large script word set behind the title (an editorial typographic lockup). */
  kicker?: string;
};

/**
 * Editorial section heading: a chapter numeral flanked by drawing gold rules,
 * a ghosted script kicker drifting behind, a masked serif title, a drawn
 * divider and an italic standfirst.
 */
export function SectionTitle({ eyebrow, title, subtitle, tone = 'dark', className = '', chapter, kicker }: Props) {
  const ref = useGsap<HTMLDivElement>(({ el, q }) => {
    const st = { trigger: el, start: 'top 82%', toggleActions: 'play none none none' };
    drawPaths(el, { scrollTrigger: { ...st, start: 'top 78%' } });
    gsap.from(q('[data-fade]'), { opacity: 0, y: 18, duration: 1.2, stagger: 0.12, scrollTrigger: st });
    gsap.fromTo(q('.st-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.inOut', scrollTrigger: st });
    const k = q('.st-kicker');
    if (k.length) {
      gsap.fromTo(k, { yPercent: 35, opacity: 0 }, { yPercent: -25, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });
  const light = tone === 'light';
  return (
    <div ref={ref} className={`relative z-10 mx-auto max-w-4xl text-center ${className}`}>
      {kicker && (
        <span
          className={`st-kicker pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none whitespace-nowrap font-script text-[24vw] leading-none sm:text-[13rem] lg:text-[16rem] ${light ? 'text-gold-600/[0.12]' : 'text-gold-400/[0.08]'}`}
          aria-hidden="true"
        >
          {kicker}
        </span>
      )}
      {chapter && (
        <div data-fade className="mb-5 flex items-center justify-center gap-4" aria-hidden="true">
          <span className={`st-rule h-px w-10 origin-right sm:w-20 ${light ? 'bg-gold-600/60' : 'bg-gold-400/60'}`} />
          <span className={`font-display text-2xl font-light italic ${light ? 'text-gold-700' : 'text-gold-300'}`}>{chapter}</span>
          <span className={`st-rule h-px w-10 origin-left sm:w-20 ${light ? 'bg-gold-600/60' : 'bg-gold-400/60'}`} />
        </div>
      )}
      <p data-fade className={`font-caps text-[11px] tracking-royal sm:text-xs ${light ? 'text-gold-700' : 'text-gold-400'}`}>
        {eyebrow}
      </p>
      <SplitText
        as="h2"
        text={title}
        className={`mt-4 font-display text-[2.9rem] font-light leading-[1.02] tracking-[-0.01em] sm:text-7xl lg:text-[6.5rem] ${light ? 'text-maroon-800' : 'text-gold-gradient'}`}
        stagger={0.03}
        duration={1.4}
      />
      <Divider className={`mx-auto mt-6 h-6 w-56 sm:w-72 ${light ? 'text-gold-600' : 'text-gold-400'}`} />
      {subtitle && (
        <p data-fade className={`mx-auto mt-5 max-w-xl font-display text-lg italic leading-relaxed sm:text-xl ${light ? 'text-ink/70' : 'text-gold-100/70'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
