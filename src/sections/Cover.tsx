import { useLayoutEffect, useRef, useState } from 'react';
import { Particles } from '../components/effects/Particles';
import { Mandala } from '../components/ornaments/Mandala';
import { ArchOutline, CornerOrnament, Divider, Toran } from '../components/ornaments/Ornaments';
import { Magnetic } from '../components/ui/Interactive';
import { SplitText } from '../components/ui/SplitText';
import { wedding } from '../config/wedding';
import { useExperience } from '../context/Experience';
import { drawPaths } from '../lib/hooks';
import { fmtDate, fmtWeekday, imgUrl } from '../lib/format';
import { gsap, isMobile, prefersReducedMotion } from '../lib/motion';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const preload = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

/**
 * Section 1 — the royal invitation card.
 *
 * Act I   · a golden mandala is drawn by an unseen hand while the page loads.
 * Act II  · the card appears: silk ribbon, wax seal, carved gatefold doors.
 * Act III · breaking the seal cracks the wax, pulls the ribbon away, the
 *           frame letterboxes like a film and the doors swing open in light.
 */
export function Cover() {
  const { open, chime } = useExperience();
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(prefersReducedMotion);
  const [ready, setReady] = useState(false);
  const [burst, setBurst] = useState(0);
  const [gone, setGone] = useState(false);
  const pctRef = useRef<HTMLParagraphElement>(null);
  const setPct = (v: number) => {
    if (pctRef.current) pctRef.current.textContent = String(v).padStart(3, '0');
  };
  const busy = useRef(false);
  const { bride, groom, monogram } = wedding.couple;

  // ── Act I: the loader ────────────────────────────────────────────────
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion) return;
    let alive = true;
    const ctx = gsap.context(() => {
      const loader = el.querySelector('.cv-loader')!;
      drawPaths(loader, { duration: 1.8, stagger: 0.12, ease: 'power2.inOut' });
      gsap.from('.cv-loader .mandala-dots', { opacity: 0, duration: 1, stagger: 0.12, delay: 0.6 });
      gsap.from('.cv-loader-text > *', { opacity: 0, y: 14, duration: 1.2, stagger: 0.15, delay: 0.3 });
      const counter = { v: 0 };
      const count = gsap.to(counter, { v: 88, duration: 2.2, ease: 'power1.inOut', onUpdate: () => setPct(Math.round(counter.v)) });

      const assets = Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        preload(imgUrl(wedding.hero.photo.src, 1800)),
        wait(2300),
      ]);
      void Promise.race([assets, wait(7000)]).then(() => {
        if (!alive) return;
        count.kill();
        const out = gsap.timeline();
        out
          .to(counter, { v: 100, duration: 0.5, ease: 'power2.out', onUpdate: () => setPct(Math.round(counter.v)) })
          .to('.cv-loader-mandala', { scale: 1.6, rotate: 45, opacity: 0, duration: 1.4, ease: 'expo.in' }, 0.4)
          .to('.cv-loader-text', { opacity: 0, y: -20, duration: 0.6, ease: 'power2.in' }, 0.5)
          .add(() => setLoaded(true), 1.1)
          .fromTo('.cv-loader-line', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'expo.inOut' }, 1.0)
          .to('.cv-loader', { clipPath: 'inset(50% 0% 50% 0%)', duration: 1.1, ease: 'expo.inOut' }, 1.2)
          .to('.cv-loader-line', { opacity: 0, duration: 0.6 }, 2.0)
          .set('.cv-loader, .cv-loader-line', { display: 'none' });
      });
    }, el);
    return () => {
      alive = false;
      ctx.revert();
    };
  }, []);

  // ── Act II: the card appears ─────────────────────────────────────────
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !loaded) return;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        setReady(true);
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.cover-mandala', { scale: 0.6, opacity: 0, rotate: -40, duration: 3 }, 0)
        .from(['.door-left', '.door-right'], { scale: 1.12, duration: 2.6, ease: 'expo.out' }, 0)
        .from('.door-shade', { opacity: 0.65, duration: 2.6, ease: 'expo.out' }, 0)
        .add(() => void drawPaths(el.querySelector('.cover-content')!, { duration: 3, stagger: 0.04 }), 0.2)
        .from('.cover-toran', { yPercent: -120, duration: 1.8, ease: 'back.out(1.2)' }, 0.5)
        .from('.cover-fade', { opacity: 0, y: 24, duration: 1.4, stagger: 0.12 }, 0.7)
        .add(() => setReady(true), 1.0)
        .from('.ribbon-l', { xPercent: -100, duration: 1.8, ease: 'expo.inOut' }, 1.4)
        .from('.ribbon-r', { xPercent: 100, duration: 1.8, ease: 'expo.inOut' }, 1.4)
        .from('.cover-seal', { scale: 0, rotate: -120, opacity: 0, duration: 1.6, ease: 'back.out(1.6)' }, 2.3)
        .from('.cover-hint', { opacity: 0, y: 10, duration: 1 }, 2.7);
    }, el);
    return () => ctx.revert();
  }, [loaded]);

  // ── Act III: breaking the seal ───────────────────────────────────────
  const handleOpen = (withSound: boolean) => {
    if (busy.current || !loaded) return;
    busy.current = true;
    if (withSound) chime();
    const el = root.current!;
    if (prefersReducedMotion) {
      open(withSound);
      gsap.to(el, { opacity: 0, duration: 0.4, onComplete: () => setGone(true) });
      return;
    }
    const mobile = isMobile();
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.to('.cover-seal', { scale: 1.12, duration: 0.18, ease: 'power2.out' })
      .set('.seal-whole', { opacity: 0 })
      .set('.seal-half', { opacity: 1 })
      .to('.cover-seal-ring', { opacity: 0, scale: 1.4, duration: 0.5 }, '<')
      .to('.seal-half-l', { x: -70, y: 140, rotate: -40, opacity: 0, duration: 1.1, ease: 'power2.in' }, '<')
      .to('.seal-half-r', { x: 70, y: 150, rotate: 35, opacity: 0, duration: 1.1, ease: 'power2.in' }, '<')
      .add(() => setBurst((b) => b + 1), '<')
      .to('.ribbon-l', { xPercent: -105, rotate: -2, duration: 1.1, ease: 'power3.in' }, 0.3)
      .to('.ribbon-r', { xPercent: 105, rotate: 2, duration: 1.1, ease: 'power3.in' }, 0.3)
      .to('.lb-bar', { scaleY: 1, duration: 0.9, ease: 'expo.inOut' }, 0.3)
      .to('.cover-content', { opacity: 0, scale: 1.06, duration: 1, ease: 'power2.in' }, 0.5)
      .to('.cover-toran', { yPercent: -130, duration: 1, ease: 'power3.in' }, 0.5)
      .to('.cover-glow', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.0)
      .fromTo('.cover-rays', { opacity: 0, rotate: 0 }, { opacity: 0.9, rotate: 40, duration: 2.6, ease: 'none' }, 1.0)
      .add(() => open(withSound), 1.2)
      .to('.door-left', { rotateY: mobile ? -95 : -110, duration: 2.3, ease: 'power4.inOut' }, 1.15)
      .to('.door-right', { rotateY: mobile ? 95 : 110, duration: 2.3, ease: 'power4.inOut' }, 1.15)
      .to('.cover-glow', { scale: 3.2, opacity: 0, duration: 1.6, ease: 'power2.inOut' }, 2.0)
      .to('.cover-rays', { opacity: 0, scale: 1.6, duration: 1.2 }, 2.4)
      .to('.lb-bar', { scaleY: 0, duration: 1.2, ease: 'expo.inOut' }, 2.6)
      .to(el, { opacity: 0, duration: 0.8, ease: 'power1.out' }, 3.0);
  };

  if (gone) return null;

  const door = (side: 'left' | 'right') => (
    <div
      className={`door-${side} absolute top-0 h-full w-1/2 overflow-hidden ${side === 'left' ? 'left-0 origin-left' : 'right-0 origin-right'}`}
      style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
    >
      <div className="silk-texture absolute inset-0 bg-maroon-800" />
      <div className={`absolute inset-y-0 flex w-[200%] items-center justify-center ${side === 'left' ? 'left-0' : 'right-0'}`}>
        <div className="cover-mandala h-[150vmin] w-[150vmin] shrink-0">
          <Mandala className="spin-slower h-full w-full text-gold-400/[0.13]" />
        </div>
      </div>
      {/* Carved door panels */}
      <div className={`absolute inset-y-[6%] ${side === 'left' ? 'left-[12%] right-[10%]' : 'left-[10%] right-[12%]'} hidden opacity-[0.22] md:block`}>
        <ArchOutline className="h-[46%] w-full text-gold-300" />
        <div className="mt-[6%] h-[44%] border border-gold-300/80" />
      </div>
      {/* Seam edge with gilded trim */}
      <div className={`absolute inset-y-0 w-px ${side === 'left' ? 'right-0' : 'left-0'} bg-gold-500/40`} />
      <div className={`absolute inset-y-0 w-10 ${side === 'left' ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'} from-black/25 to-transparent`} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />
      <div className="door-shade absolute inset-0 bg-black opacity-0" />
    </div>
  );

  const sealFace = (
    <span className="font-script text-3xl text-gold-200 sm:text-4xl">
      {monogram[0]}
      <span className="mx-0.5 align-middle font-caps text-xs text-gold-400">&amp;</span>
      {monogram[1]}
    </span>
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] overflow-clip"
      style={{ perspective: '2200px' }}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
      aria-busy={!loaded}
    >
      <div className="cover-glow pointer-events-none absolute inset-0 z-0 m-auto h-[60vmax] w-[60vmax] rounded-full opacity-0" style={{ background: 'radial-gradient(circle, rgba(255,238,190,.95), rgba(226,194,122,.35) 40%, transparent 70%)' }} />
      <div className="cover-rays pointer-events-none absolute inset-0 z-0 m-auto h-[140vmax] w-[140vmax] opacity-0" aria-hidden="true" />
      {door('left')}
      {door('right')}

      <Particles mode="petals" density={22} burst={burst} className="absolute inset-0 z-20 h-full w-full" />

      <Toran className="cover-toran absolute inset-x-0 top-0 z-30 h-16 w-full sm:h-24" swags={isMobile() ? 4 : 7} />

      <div className="cover-content absolute inset-0 z-30 flex items-center justify-center px-5 pb-8 pt-20 sm:px-12 sm:pb-12 sm:pt-28">
        {/* Golden frame */}
        <div className="pointer-events-none absolute inset-3 sm:inset-6 lg:inset-10">
          <svg className="frame-svg absolute inset-0 h-full w-full text-gold-400" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
            <rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <rect x="1.4" y="1.4" width="97.2" height="97.2" fill="none" stroke="currentColor" strokeWidth="0.5" opacity=".55" vectorEffect="non-scaling-stroke" />
          </svg>
          <CornerOrnament className="absolute left-0 top-0 h-20 w-20 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute right-0 top-0 h-20 w-20 -scale-x-100 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute bottom-0 left-0 h-20 w-20 -scale-y-100 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute bottom-0 right-0 h-20 w-20 -scale-100 text-gold-400 sm:h-32 sm:w-32" />
        </div>

        <div className="relative flex max-w-3xl flex-col items-center text-center">
          <p className="cover-fade font-deva text-lg text-gold-300 sm:text-2xl">{wedding.invocation}</p>
          <p className="cover-fade mt-1 font-caps text-[9px] tracking-[0.3em] text-gold-500/80 sm:text-[10px]">{wedding.invocationTranslation}</p>
          <Divider className="mt-3 h-5 w-44 text-gold-400 sm:mt-5 sm:w-64" />
          <p className="cover-fade mt-3 font-display text-base italic text-gold-100/80 sm:mt-5 sm:text-xl">{wedding.cover.preface}</p>

          <h1 className="mt-[1vh] flex flex-col items-center leading-none">
            <span className="sr-only">
              {groom.first} and {bride.first}
            </span>
            <SplitText text={groom.first} mode="manual" play={ready} variant="blur" stagger={0.08} duration={1.6} className="font-script text-[clamp(3.2rem,min(16vw,11vh),9rem)] text-gold-gradient" charClassName="pr-[0.04em]" />
            <span className="cover-fade -my-1 font-caps text-sm tracking-royal text-gold-400 sm:-my-3 sm:text-lg">&amp;</span>
            <SplitText text={bride.first} mode="manual" play={ready} variant="blur" stagger={0.08} duration={1.6} delay={0.4} className="font-script text-[clamp(3.2rem,min(16vw,11vh),9rem)] text-gold-gradient" charClassName="pr-[0.04em]" />
          </h1>

          <p className="cover-fade mt-[1vh] max-w-md font-display text-base italic leading-snug text-gold-100/80 sm:text-xl">{wedding.cover.request}</p>
          <p className="cover-fade mt-3 font-caps text-[10px] tracking-royal text-gold-300 sm:mt-5 sm:text-xs">
            {fmtWeekday(wedding.weddingDate)} · {fmtDate(wedding.weddingDate)}
          </p>
          <p className="cover-fade mt-1 font-caps text-[10px] tracking-royal text-gold-500 sm:text-xs">{wedding.city}</p>

          {/* Silk ribbon (belly band) with the wax seal tied across it */}
          <div className="relative mt-[3vh] flex items-center justify-center">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[18px] w-0 -translate-y-1/2 sm:h-[22px]" aria-hidden="true">
              <div className="ribbon ribbon-l absolute right-0 top-0 h-full w-[100vw]" />
              <div className="ribbon ribbon-r absolute left-0 top-0 h-full w-[100vw]" />
            </div>
            <Magnetic strength={0.4}>
              <button
                onClick={() => handleOpen(true)}
                className="cover-seal seal group relative flex h-[clamp(6rem,15vh,9rem)] w-[clamp(6rem,15vh,9rem)] items-center justify-center rounded-full"
                aria-label={`${wedding.cover.buttonLabel} with music`}
                data-cursor="Open"
              >
                <svg className="cover-seal-ring spin-slow absolute inset-0 h-full w-full text-gold-300" viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <path id="seal-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                  </defs>
                  <text className="fill-current font-caps" style={{ fontSize: 13.5, letterSpacing: 5.2 }}>
                    <textPath href="#seal-circle">{`${wedding.cover.buttonLabel} ✦ Break the Seal ✦ `.toUpperCase()}</textPath>
                  </text>
                </svg>
                <span className="seal-whole seal-wax relative flex h-[62%] w-[62%] items-center justify-center rounded-full transition-transform duration-700 group-hover:scale-110">
                  {sealFace}
                </span>
                {/* The two halves the seal cracks into */}
                <span className="seal-half seal-half-l seal-wax pointer-events-none absolute flex h-[62%] w-[62%] items-center justify-center rounded-full opacity-0" aria-hidden="true">
                  {sealFace}
                </span>
                <span className="seal-half seal-half-r seal-wax pointer-events-none absolute flex h-[62%] w-[62%] items-center justify-center rounded-full opacity-0" aria-hidden="true">
                  {sealFace}
                </span>
                <span className="seal-pulse absolute inset-0 rounded-full" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
          <button onClick={() => handleOpen(false)} className="cover-hint mt-4 font-caps text-[9px] tracking-[0.3em] text-gold-500/80 underline-offset-4 transition-colors hover:text-gold-300 hover:underline sm:text-[10px]">
            Open without sound
          </button>
        </div>
      </div>

      {/* Cinematic letterbox */}
      <div className="lb-bar pointer-events-none absolute inset-x-0 top-0 z-[45] h-[12vh] origin-top scale-y-0 bg-black" aria-hidden="true" />
      <div className="lb-bar pointer-events-none absolute inset-x-0 bottom-0 z-[45] h-[12vh] origin-bottom scale-y-0 bg-black" aria-hidden="true" />

      {/* Act I — loader */}
      {!prefersReducedMotion && (
        <>
          <div className="cv-loader absolute inset-0 z-50 flex flex-col items-center justify-center bg-maroon-950" aria-hidden="true">
            <div className="silk-texture absolute inset-0 opacity-60" />
            <div className="cv-loader-mandala relative h-[min(62vw,46vh)] w-[min(62vw,46vh)]">
              <Mandala draw rings={6} className="h-full w-full text-gold-400" weight={1.1} />
            </div>
            <div className="cv-loader-text relative mt-8 flex flex-col items-center text-center">
              <p className="font-deva text-lg text-gold-300 sm:text-xl">శుభ ముహూర్తం</p>
              <p className="mt-2 font-caps text-[10px] tracking-royal text-gold-500">
                {groom.first} &amp; {bride.first}
              </p>
              <p ref={pctRef} className="mt-5 font-display text-4xl font-light tabular-nums lining-nums text-gold-200">000</p>
            </div>
          </div>
          <div className="cv-loader-line pointer-events-none absolute inset-x-0 top-1/2 z-50 h-px scale-x-0 bg-gradient-to-r from-transparent via-gold-300 to-transparent" aria-hidden="true" />
        </>
      )}
      <span className="sr-only" role="status">
        {loaded ? '' : 'Preparing your invitation…'}
      </span>
    </div>
  );
}
