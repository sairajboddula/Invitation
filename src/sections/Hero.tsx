import { Marigold } from '../components/ornaments/Marigold';
import { ChevronDown } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { Particles } from '../components/effects/Particles';
import { Mandala } from '../components/ornaments/Mandala';
import { Lotus } from '../components/ornaments/Ornaments';
import { SmartImage } from '../components/ui/Interactive';
import { SplitText } from '../components/ui/SplitText';
import { wedding } from '../config/wedding';
import { useExperience } from '../context/Experience';
import { fmtDots } from '../lib/format';
import { gsap, prefersReducedMotion } from '../lib/motion';

/**
 * Section 2 — the hero. The couple is first seen through a palace-arch
 * window; scrolling dissolves the arch until the photograph fills the
 * screen and the welcome message writes itself in, word by word.
 */
export function Hero() {
  const { opened, scrollTo } = useExperience();
  const root = useRef<HTMLElement>(null);
  const { bride, groom } = wedding.couple;
  const words = wedding.hero.intro.split(' ');

  // Scroll choreography (pinned).
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ mobile: '(max-width: 767px)', desktop: '(min-width: 768px)' }, (c) => {
        const mobile = c.conditions?.mobile;
        const startClip = mobile ? 'inset(23% 12% 21% 12% round 999px 999px 0px 0px)' : 'inset(13% 35% 11% 35% round 999px 999px 0px 0px)';
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top top', end: mobile ? '+=140%' : '+=170%', pin: true, scrub: 0.8, anticipatePin: 1 },
        });
        tl.fromTo('.hero-window', { clipPath: startClip }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'power2.inOut', duration: 1, immediateRender: true }, 0)
          .to('.hero-arch-line', { opacity: 0, scale: 1.15, duration: 0.4 }, 0)
          .fromTo('.hero-img-scroll', { scale: 1.28 }, { scale: 1.02, ease: 'none', duration: 1.6 }, 0)
          .to('.hero-left', { xPercent: mobile ? 0 : -40, yPercent: mobile ? -60 : 0, opacity: 0, duration: 0.7, ease: 'power2.in' }, 0)
          .to('.hero-right', { xPercent: mobile ? 0 : 40, yPercent: mobile ? 60 : 0, opacity: 0, duration: 0.7, ease: 'power2.in' }, 0)
          .to('.hero-cue', { opacity: 0, y: 20, duration: 0.2 }, 0)
          .to('.hero-shade', { opacity: 0.72, duration: 0.7 }, 0.55)
          .fromTo('.hero-msg-ornament', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4 }, 0.85)
          .fromTo('.hero-word', { opacity: 0.06, y: 12 }, { opacity: 1, y: 0, stagger: 0.025, duration: 0.3 }, 0.9)
          .to('.hero-mandala', { rotate: 120, scale: 1.3, ease: 'none', duration: 1.9 }, 0)
          // Foreground blooms rush past the lens — a dolly through the garland.
          .fromTo('.hero-fg-l', { xPercent: 0, yPercent: 0, scale: 1 }, { xPercent: -120, yPercent: -40, scale: 2.6, rotate: -40, ease: 'power1.in', duration: 1 }, 0)
          .fromTo('.hero-fg-r', { xPercent: 0, yPercent: 0, scale: 1 }, { xPercent: 120, yPercent: 30, scale: 2.8, rotate: 50, ease: 'power1.in', duration: 1 }, 0.05)
          .to('.hero-flower', { yPercent: 60, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Entrance after the doors open.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      if (!opened) {
        gsap.set(['.hero-intro', '.hero-window-in', '.hero-fg-bloom'], { opacity: 0 });
        return;
      }
      const tl = gsap.timeline({ delay: 0.9, defaults: { ease: 'expo.out' } });
      tl.fromTo('.hero-window-in', { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 2.6 }, 0)
        .fromTo('.hero-arch-line', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 2 }, 0.3)
        .fromTo('.hero-intro', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.6, stagger: 0.12 }, 0.6)
        .fromTo('.hero-flower', { opacity: 0, y: 60, rotate: (i) => (i ? 20 : -20) }, { opacity: 1, y: 0, rotate: 0, duration: 2.2 }, 0.8)
        .fromTo('.hero-fg-bloom', { opacity: 0, scale: 0.3, rotate: -90 }, { opacity: 1, scale: 1, rotate: 0, duration: 2.4, stagger: 0.2 }, 1.0);
    }, el);
    return () => ctx.revert();
  }, [opened]);

  return (
    <section id="home" ref={root} className="relative h-[100svh] w-full overflow-clip bg-maroon-950" aria-label="Welcome">
      <div className="silk-texture absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="hero-mandala h-[130vmax] w-[130vmax] shrink-0 md:h-[110vmax] md:w-[110vmax]">
          <Mandala className="h-full w-full text-gold-500/[0.09]" weight={0.8} />
        </div>
      </div>

      {/* The arch window */}
      <div className="hero-window absolute inset-0 will-change-[clip-path]">
        <div className="hero-img-scroll h-full w-full">
          <div className="hero-window-in h-full w-full">
            <SmartImage src={wedding.hero.photo.src} alt={wedding.hero.photo.alt} eager className="h-full w-full" imgClassName="kenburns object-[40%_30%]" width={1800} />
          </div>
        </div>
        <div className="hero-shade absolute inset-0 bg-maroon-950 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-950/40 via-transparent to-maroon-950/70" />
      </div>
      <div
        className="hero-arch-line pointer-events-none absolute left-[calc(12%-10px)] right-[calc(12%-10px)] top-[calc(23%-10px)] bottom-[calc(21%-0px)] rounded-t-full border border-b-0 border-gold-400/70 md:bottom-[11%] md:left-[calc(35%-14px)] md:right-[calc(35%-14px)] md:top-[calc(13%-14px)]"
        aria-hidden="true"
      >
        <div className="absolute inset-[6px] rounded-t-full border border-b-0 border-gold-400/30" />
      </div>

      <Particles mode="dust" density={36} className="absolute inset-0 h-full w-full" />

      {/* Names — flanking the arch on desktop, above/below it on mobile */}
      <div className="absolute inset-x-0 top-[8%] md:inset-x-auto md:left-[4vw] md:top-1/2 md:w-[29vw] md:-translate-y-1/2">
      <div className="hero-left flex flex-col items-center text-center">
        <p className="hero-intro font-caps text-[10px] tracking-royal text-gold-400 sm:text-[11px]">{wedding.hero.eyebrow}</p>
        <h1 className="mt-2 md:mt-8">
          <SplitText text={groom.first} mode="manual" play={opened} variant="rise" delay={1.2} stagger={0.07} duration={1.6} className="font-script text-[3.9rem] leading-[1.1] text-gold-gradient text-shadow-royal md:text-[8.5vw] md:leading-[0.9]" charClassName="pr-[0.04em]" />
          <span className="sr-only">and {bride.first}</span>
        </h1>
        {groom.full !== groom.first && <p className="hero-intro hidden font-display text-lg italic text-gold-100/70 md:block">{groom.full}</p>}
      </div>
      </div>
      <div className="absolute inset-x-0 bottom-[6%] md:inset-x-auto md:bottom-auto md:right-[4vw] md:top-1/2 md:w-[29vw] md:-translate-y-1/2">
      <div className="hero-right flex flex-col items-center text-center">
        <span className="hero-intro font-caps text-sm text-gold-400 md:hidden">&amp;</span>
        <div aria-hidden="true">
          <SplitText text={bride.first} mode="manual" play={opened} variant="rise" delay={1.5} stagger={0.07} duration={1.6} className="font-script text-[3.9rem] leading-[1.1] text-gold-gradient text-shadow-royal md:text-[8.5vw] md:leading-[0.9]" charClassName="pr-[0.04em]" />
        </div>
        {bride.full !== bride.first && <p className="hero-intro hidden font-display text-lg italic text-gold-100/70 md:block">{bride.full}</p>}
        <p className="hero-intro mt-1 font-caps text-[11px] tracking-royal text-gold-300 md:mt-6 md:text-sm">{fmtDots(wedding.weddingDate)}</p>
        <p className="hero-intro mt-1 font-caps text-[9px] tracking-royal text-gold-500 md:text-[11px]">{wedding.city}</p>
      </div>
      </div>

      <div className="hero-fg-l pointer-events-none absolute -left-10 top-[50%] z-20 w-28 sm:w-40" aria-hidden="true">
        <Marigold tone="orange" className="hero-fg-bloom w-full drop-shadow-2xl" />
      </div>
      <div className="hero-fg-r pointer-events-none absolute -right-8 top-[16%] z-20 w-20 blur-[1px] sm:w-32" aria-hidden="true">
        <Marigold tone="rose" className="hero-fg-bloom w-full drop-shadow-2xl" />
      </div>
      <Lotus className="hero-flower pointer-events-none absolute -bottom-2 -left-6 hidden w-40 text-gold-500/50 md:block lg:w-56" />
      <Lotus className="hero-flower pointer-events-none absolute -bottom-2 -right-6 hidden w-40 text-gold-500/50 md:block lg:w-56" />

      {/* Intro message revealed by scroll */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          <svg className="hero-msg-ornament mx-auto mb-6 h-10 w-10 text-gold-300 opacity-0" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16Z" fill="none" stroke="currentColor" />
            <circle cx="20" cy="20" r="3" fill="currentColor" />
          </svg>
          <p className="font-display text-[1.55rem] font-light leading-snug text-ivory sm:text-4xl lg:text-[2.75rem]" aria-label={wedding.hero.intro}>
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className="hero-word inline-block opacity-0" style={prefersReducedMotion ? { opacity: 1 } : undefined}>
                {w}&nbsp;
              </span>
            ))}
          </p>
        </div>
      </div>

      <button
        onClick={() => scrollTo('#story')}
        className="hero-cue absolute inset-x-0 bottom-6 mx-auto hidden w-fit flex-col items-center gap-2 text-gold-300 md:flex"
        aria-label="Scroll to our story"
      >
        <span className="font-caps text-[10px] tracking-royal">Scroll</span>
        <span className="scroll-line" />
        <ChevronDown size={14} className="animate-bounce" />
      </button>
    </section>
  );
}
