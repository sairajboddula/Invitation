import { useLayoutEffect, useRef } from 'react';
import { Mandala } from '../components/ornaments/Mandala';
import { Divider, Lotus } from '../components/ornaments/Ornaments';
import { SmartImage } from '../components/ui/Interactive';
import { SplitText } from '../components/ui/SplitText';
import { wedding } from '../config/wedding';
import { drawPaths } from '../lib/hooks';
import { gsap, prefersReducedMotion } from '../lib/motion';

/**
 * Section 3 — Our Story. On large screens the chapters travel sideways
 * like a scroll painting (pinned horizontal scroll); on phones they become
 * a vertical timeline with its own reveal choreography.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { story } = wedding;

  useLayoutEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const distance = () => tr.scrollWidth - window.innerWidth;
        const horizontal = gsap.to(tr, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo('.story-thread', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true } });
        gsap.to('.story-mandala', { rotate: 180, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distance()}`, scrub: true } });

        gsap.utils.toArray<HTMLElement>('.story-chapter').forEach((ch) => {
          const st = { containerAnimation: horizontal, trigger: ch, start: 'left 85%', end: 'center 55%', scrub: true };
          gsap.fromTo(ch.querySelector('.story-photo'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)', ease: 'power2.out', scrollTrigger: st });
          gsap.fromTo(ch.querySelector('.story-photo img'), { scale: 1.4 }, { scale: 1, ease: 'none', scrollTrigger: { ...st, end: 'right 20%' } });
          gsap.fromTo(ch.querySelector('.story-year'), { xPercent: 30 }, { xPercent: -30, ease: 'none', scrollTrigger: { containerAnimation: horizontal, trigger: ch, start: 'left right', end: 'right left', scrub: true } });
          gsap.from(ch.querySelectorAll('.story-text > *'), { opacity: 0, y: 40, stagger: 0.12, duration: 1.2, scrollTrigger: { containerAnimation: horizontal, trigger: ch, start: 'left 60%', toggleActions: 'play none none reverse' } });
        });
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.story-chapter').forEach((ch) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: ch, start: 'top 78%', toggleActions: 'play none none none' } });
          tl.fromTo(ch.querySelector('.story-photo'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)', duration: 1.6, ease: 'expo.out' })
            .from(ch.querySelector('.story-photo img'), { scale: 1.35, duration: 2, ease: 'expo.out' }, 0)
            .from(ch.querySelectorAll('.story-text > *'), { opacity: 0, y: 30, stagger: 0.1, duration: 1 }, 0.3);
          gsap.fromTo(ch.querySelector('.story-year'), { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        gsap.fromTo('.story-vline', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.story-chapters', start: 'top 70%', end: 'bottom 70%', scrub: true } });
      });

      drawPaths(el.querySelector('.story-end')!, { scrollTrigger: { trigger: '.story-end', start: 'top 85%', toggleActions: 'play none none none' } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={root} className="paper-texture relative overflow-clip bg-ivory text-ink" aria-label={story.title}>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="story-mandala h-[90vmax] w-[90vmax] shrink-0">
          <Mandala className="h-full w-full text-gold-600/[0.08]" />
        </div>
      </div>

      <div ref={track} className="relative flex flex-col lg:h-[100svh] lg:w-max lg:flex-row lg:items-center">
        {/* Intro panel */}
        <div className="flex shrink-0 flex-col justify-center px-6 pb-10 pt-28 sm:px-12 lg:h-full lg:w-[55vw] lg:pl-[8vw] lg:pr-[4vw] lg:pt-0">
          <p className="flex items-center gap-4 font-caps text-[11px] tracking-royal text-gold-700 sm:text-xs">
            <span className="font-display text-2xl font-light normal-case italic tracking-normal">II</span>
            <span className="h-px w-12 bg-gold-600/60" />
            Mana Katha · Chapter by chapter
          </p>
          <SplitText as="h2" text={story.title} className="mt-4 font-display text-[3.4rem] font-light leading-none text-maroon-800 sm:text-8xl lg:text-[9vw]" />
          <Divider className="mt-6 h-6 w-60 text-gold-600" />
          <SplitText as="p" text={story.intro} by="words" variant="blur" stagger={0.04} className="mt-8 max-w-lg font-display text-xl italic leading-relaxed text-ink/80 sm:text-2xl" />
          <p className="mt-10 hidden items-center gap-3 font-caps text-[10px] tracking-royal text-gold-700 lg:flex">
            <span className="h-px w-16 bg-gold-600" /> Keep scrolling
          </p>
        </div>

        <div className="story-chapters relative flex flex-col gap-24 px-6 pb-16 sm:px-12 lg:h-full lg:flex-row lg:items-center lg:gap-0 lg:px-0 lg:pb-0">
          <span className="story-vline absolute bottom-0 left-[2.15rem] top-0 w-px origin-top bg-gradient-to-b from-gold-600 via-gold-500 to-transparent sm:left-[3.4rem] lg:hidden" aria-hidden="true" />
          {story.chapters.map((c, i) => (
            <article key={c.year} className={`story-chapter relative flex shrink-0 flex-col pl-10 sm:pl-14 lg:h-full lg:w-[72vw] lg:flex-row lg:items-center lg:gap-[5vw] lg:pl-[4vw] lg:pr-[4vw] ${i % 2 ? 'lg:flex-row-reverse' : ''}`}>
              <span className="absolute left-[1.55rem] top-2 h-3 w-3 rotate-45 border border-gold-600 bg-ivory sm:left-[2.8rem] lg:hidden" aria-hidden="true" />
              <div className="story-year pointer-events-none absolute -top-10 right-0 select-none font-display text-[7rem] font-light leading-none text-outline-gold sm:text-[10rem] lg:bottom-[8%] lg:left-[10%] lg:right-auto lg:top-auto lg:text-[18vw]" aria-hidden="true">
                {c.year}
              </div>
              <div className="relative w-full max-w-sm sm:max-w-md lg:w-[26vw] lg:max-w-none">
                <div className="absolute -inset-3 rounded-t-full border border-gold-600/50" aria-hidden="true" />
                <SmartImage src={c.photo.src} alt={c.photo.alt} className="story-photo aspect-[3/4] w-full rounded-t-full shadow-2xl shadow-maroon-900/20" sizes="(min-width:1024px) 26vw, 90vw" width={900} />
              </div>
              <div className="story-text relative mt-8 max-w-md lg:mt-0 lg:w-[28vw]">
                <p className="font-caps text-xs tracking-royal text-gold-700">
                  Chapter {String(i + 1).padStart(2, '0')} · {c.year}
                </p>
                <h3 className="mt-3 font-display text-4xl font-medium text-maroon-800 sm:text-5xl">{c.title}</h3>
                <div className="mt-5 h-px w-20 bg-gold-600" />
                <p className="mt-5 font-display text-xl leading-relaxed text-ink/80">{c.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="story-end flex shrink-0 flex-col items-center justify-center px-6 pb-28 pt-8 text-center lg:h-full lg:w-[45vw] lg:pb-0 lg:pt-0">
          <Lotus className="h-16 w-28 text-gold-600" />
          <p className="mt-6 font-script text-5xl text-maroon-700 sm:text-6xl">and so, forever…</p>
          <Divider className="mt-6 h-6 w-56 text-gold-600" />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-10 left-0 right-0 hidden h-px bg-gold-600/20 lg:block" aria-hidden="true">
        <div className="story-thread h-px origin-left bg-gradient-to-r from-gold-700 via-gold-500 to-gold-300" />
      </div>
    </section>
  );
}
